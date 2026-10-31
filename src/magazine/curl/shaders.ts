/**
 * Shared GLSL. Sheet coordinates are CSS pixels, spine at x = 0, y pointing down.
 * World space is CSS pixels too, with y flipped (three.js is y-up).
 */

const common = /* glsl */ `
  #define PI 3.141592653589793
  uniform vec2 uOrigin;
  uniform vec2 uNormal;
  uniform float uRadius;
  uniform vec2 uSize;
  uniform vec2 uSpine;
  /** 0 while the lifted paper is still all in the roll, 1 once a real flap lies folded back. */
  uniform float uFlap;

  float sdBox(vec2 p, vec2 lo, vec2 hi) {
    vec2 c = (lo + hi) * 0.5;
    vec2 h = (hi - lo) * 0.5;
    vec2 d = abs(p - c) - h;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
  }

  // Shadow cast on the table plane by the folded flap and the roll.
  float castShadow(vec2 q) {
    float u = dot(q - uOrigin, uNormal);
    if (u > 0.0) {
      // Freshly revealed paper, darkest right under the roll.
      return 0.5 * exp(-u / (6.0 + 1.8 * uRadius));
    }
    // Which point of the sheet would be lying above q once folded?
    vec2 src = q + (PI * uRadius - 2.0 * u) * uNormal;
    float d = sdBox(src, vec2(0.0), uSize);
    float flap = d < 0.0 ? 0.45 : 0.45 * exp(-d / (4.0 + 0.25 * uRadius));
    return flap * uFlap;
  }
`;

export const sheetVertex = /* glsl */ `
  ${common}
  varying vec2 vUv;
  varying vec2 vSheet;
  varying vec3 vNormal;
  varying float vLift;
  varying vec3 vView;
  varying float vX;

  void main() {
    vec2 p = position.xy;
    float s = dot(p - uOrigin, uNormal);
    vec3 pos = vec3(p, 0.0);
    vec3 nrm = vec3(0.0, 0.0, 1.0);

    if (s > 0.0) {
      vec2 base = p - s * uNormal;
      if (uRadius > 0.001 && s < PI * uRadius) {
        float a = s / uRadius;
        pos = vec3(base + uNormal * uRadius * sin(a), uRadius * (1.0 - cos(a)));
        nrm = vec3(-uNormal * sin(a), cos(a));
      } else {
        pos = vec3(base - uNormal * (s - PI * uRadius), 2.0 * uRadius + 0.6);
        nrm = vec3(0.0, 0.0, -1.0);
      }
    }

    vSheet = p;
    vNormal = nrm;
    vLift = pos.z;
    vX = pos.x;
    vUv = vec2(p.x / uSize.x, 1.0 - p.y / uSize.y);

    vec3 world = vec3(uSpine.x + pos.x, -(uSpine.y + pos.y), pos.z + 0.5);
    // In sheet space (y down), like the normal.
    vec3 view = cameraPosition - world;
    vView = vec3(view.x, -view.y, view.z);
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }
`;

export const sheetFragment = /* glsl */ `
  ${common}
  uniform sampler2D uFront;
  uniform sampler2D uBack;
  uniform float uStrength;
  uniform float uVanish;
  uniform float uEdgeFade;
  varying vec2 vUv;
  varying vec2 vSheet;
  varying vec3 vNormal;
  varying float vLift;
  varying vec3 vView;
  varying float vX;

  void main() {
    // Which face shows is decided on the smooth normal, not per triangle:
    // the silhouette of the roll stays clean instead of saw-toothed.
    bool front = dot(vNormal, vView) >= 0.0;
    vec3 N = normalize(front ? vNormal : -vNormal);
    vec4 tex = front ? texture2D(uFront, vUv) : texture2D(uBack, vec2(1.0 - vUv.x, vUv.y));

    // Key light from the top left, slightly in front of the magazine.
    vec3 L = normalize(vec3(-0.35, -0.45, 1.0));
    float diffuse = max(dot(N, L), 0.0) / L.z;
    // Never brighter than paper lying flat, or the fold reads as a seam.
    float shade = mix(0.42, 1.0, clamp(diffuse, 0.0, 1.0));

    // Satin sheen of the paper along the roll.
    vec3 Hv = normalize(L + vec3(0.0, 0.0, 1.0));
    float sheen = max(pow(max(dot(N, Hv), 0.0), 48.0) - pow(Hv.z, 48.0), 0.0);

    vec3 color = tex.rgb * shade + sheen * 0.05;

    // The flap throws a shadow on the part of the sheet still lying flat.
    if (dot(vSheet - uOrigin, uNormal) <= 0.0) color *= 1.0 - castShadow(vSheet) * uStrength;

    // Single page only: paper passing beyond the spine dissolves, and the sheet fades as it lands.
    float alpha = mix(1.0, smoothstep(-0.4 * uSize.x, -0.01 * uSize.x, vX), uEdgeFade) * uVanish;
    gl_FragColor = vec4(color, alpha);
  }
`;

export const shadowVertex = /* glsl */ `
  ${common}
  varying vec2 vSheet;
  void main() {
    vSheet = position.xy;
    vec3 world = vec3(uSpine.x + position.x, -(uSpine.y + position.y), 0.0);
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  }
`;

export const shadowFragment = /* glsl */ `
  ${common}
  uniform float uStrength;
  varying vec2 vSheet;
  void main() {
    gl_FragColor = vec4(0.0, 0.0, 0.0, castShadow(vSheet) * uStrength);
  }
`;
