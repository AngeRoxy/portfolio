import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  DoubleSide,
  LinearMipmapLinearFilter,
  Mesh,
  NoColorSpace,
  NoToneMapping,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  WebGLRenderer,
  type IUniform,
} from 'three';
import type { Curl } from './geometry';
import { shadowFragment, shadowVertex, sheetFragment, sheetVertex } from './shaders';

export interface CurlFrame {
  /** Spine position in viewport CSS pixels. */
  spineX: number;
  top: number;
  W: number;
  H: number;
  /** Left bound of the shadow-receiving area, in sheet coordinates (-W for a spread). */
  shadowFrom: number;
  /** Single page: a turned page dissolves as it leaves the frame instead of lying beside the next. */
  vanish: boolean;
  curl: Curl;
}

const FOV = 18;

function grid(x0: number, x1: number, H: number, segX: number, segY: number) {
  const geometry = new BufferGeometry();
  const positions = new Float32Array((segX + 1) * (segY + 1) * 3);
  for (let j = 0, k = 0; j <= segY; j++) {
    for (let i = 0; i <= segX; i++, k += 3) {
      positions[k] = x0 + ((x1 - x0) * i) / segX;
      positions[k + 1] = (H * j) / segY;
      positions[k + 2] = 0;
    }
  }
  // Counter-clockwise once y is flipped to world space, so the front faces the camera.
  const indices: number[] = [];
  for (let j = 0; j < segY; j++) {
    for (let i = 0; i < segX; i++) {
      const a = j * (segX + 1) + i;
      const b = a + 1;
      const c = a + segX + 1;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  return geometry;
}

/**
 * Draws the single sheet being turned, plus the shadows it throws, on a transparent
 * canvas laid over the DOM magazine. Idle canvases are not redrawn at all.
 */
export class CurlRenderer {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(FOV, 1, 1, 10000);
  private uniforms: Record<string, IUniform>;
  private sheet: Mesh<BufferGeometry, ShaderMaterial>;
  private shadow: Mesh<BufferGeometry, ShaderMaterial>;
  private textures = new WeakMap<HTMLCanvasElement, CanvasTexture>();
  private size = { W: 0, H: 0, shadowFrom: 0 };
  private maxAnisotropy: number;

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, premultipliedAlpha: true });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = NoToneMapping;
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.maxAnisotropy = this.renderer.capabilities.getMaxAnisotropy();

    this.uniforms = {
      uOrigin: { value: [0, 0] },
      uNormal: { value: [1, 0] },
      uRadius: { value: 0 },
      uSize: { value: [1, 1] },
      uSpine: { value: [0, 0] },
      uStrength: { value: 0 },
      uFlap: { value: 0 },
      uVanish: { value: 1 },
      uEdgeFade: { value: 0 },
      uFront: { value: null },
      uBack: { value: null },
    };

    const sheetMaterial = new ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: sheetVertex,
      fragmentShader: sheetFragment,
      side: DoubleSide,
      transparent: true,
    });
    const shadowMaterial = new ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: shadowVertex,
      fragmentShader: shadowFragment,
      transparent: true,
      depthWrite: false,
    });

    this.sheet = new Mesh(new BufferGeometry(), sheetMaterial);
    this.shadow = new Mesh(new BufferGeometry(), shadowMaterial);
    this.sheet.frustumCulled = false;
    this.shadow.frustumCulled = false;
    this.shadow.renderOrder = 0;
    this.sheet.renderOrder = 1;
    this.scene.add(this.shadow, this.sheet);
  }

  resize(vw: number, vh: number, dpr: number) {
    this.renderer.setPixelRatio(Math.min(dpr, 2));
    this.renderer.setSize(vw, vh, false);
    // At z = 0 one world unit is exactly one CSS pixel, so the sheet lines up with the DOM.
    const distance = vh / 2 / Math.tan(((FOV / 2) * Math.PI) / 180);
    this.camera.aspect = vw / vh;
    this.camera.near = distance * 0.2;
    this.camera.far = distance * 2;
    this.camera.position.set(vw / 2, -vh / 2, distance);
    this.camera.lookAt(vw / 2, -vh / 2, 0);
    this.camera.updateProjectionMatrix();
  }

  private ensureGeometry(W: number, H: number, shadowFrom: number) {
    if (this.size.W === W && this.size.H === H && this.size.shadowFrom === shadowFrom) return;
    this.sheet.geometry.dispose();
    this.shadow.geometry.dispose();
    this.sheet.geometry = grid(0, W, H, 128, 160);
    this.shadow.geometry = grid(shadowFrom, W, H, 1, 1);
    this.size = { W, H, shadowFrom };
  }

  private texture(canvas: HTMLCanvasElement) {
    let texture = this.textures.get(canvas);
    if (!texture) {
      texture = new CanvasTexture(canvas);
      // Snapshots are already sRGB and the shader writes straight to the canvas: no conversion.
      texture.colorSpace = NoColorSpace;
      texture.minFilter = LinearMipmapLinearFilter;
      texture.anisotropy = this.maxAnisotropy;
      this.textures.set(canvas, texture);
    }
    return texture;
  }

  setFaces(front: HTMLCanvasElement, back: HTMLCanvasElement) {
    this.uniforms.uFront.value = this.texture(front);
    this.uniforms.uBack.value = this.texture(back);
  }

  release(canvas: HTMLCanvasElement) {
    this.textures.get(canvas)?.dispose();
    this.textures.delete(canvas);
  }

  draw({ spineX, top, W, H, shadowFrom, vanish, curl }: CurlFrame) {
    this.ensureGeometry(W, H, shadowFrom);
    const u = this.uniforms;
    u.uOrigin.value = [curl.origin.x, curl.origin.y];
    u.uNormal.value = [curl.normal.x, curl.normal.y];
    u.uRadius.value = curl.radius;
    // Length of paper beyond the roll, i.e. lying folded back over the sheet.
    const reach = Math.max(
      ...[[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => (x - curl.origin.x) * curl.normal.x + (y - curl.origin.y) * curl.normal.y),
    );
    u.uFlap.value = Math.min(1, Math.max(0, (reach - Math.PI * curl.radius) / 40));
    u.uSize.value = [W, H];
    u.uSpine.value = [spineX, top];
    const fadeIn = Math.min(1, curl.progress / 0.04);
    const fadeOut = Math.min(1, (1 - curl.progress) / 0.08);
    u.uStrength.value = Math.max(0, Math.min(fadeIn, fadeOut));
    const t = Math.min(1, Math.max(0, (curl.progress - 0.9) / 0.09));
    u.uVanish.value = vanish ? 1 - t * t * (3 - 2 * t) : 1;
    u.uEdgeFade.value = vanish ? 1 : 0;
    this.renderer.render(this.scene, this.camera);
  }

  clear() {
    this.renderer.clear();
  }

  dispose() {
    this.sheet.geometry.dispose();
    this.shadow.geometry.dispose();
    this.sheet.material.dispose();
    this.shadow.material.dispose();
    this.renderer.dispose();
  }
}
