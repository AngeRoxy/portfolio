'use client';

import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { CanvasTexture, SRGBColorSpace, type Group } from 'three';
import { createCodeScreen } from './codeScreen';

function keyboardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1c1c1f';
  ctx.fillRect(0, 0, 1024, 384);
  const rows = [14, 14, 13, 12, 11];
  rows.forEach((count, r) => {
    const keyW = 1000 / 14.6;
    const offset = (1024 - count * keyW) / 2;
    for (let i = 0; i < count; i++) {
      ctx.fillStyle = '#0d0d0f';
      ctx.beginPath();
      ctx.roundRect(offset + i * keyW + 4, 14 + r * 72, keyW - 8, 60, 8);
      ctx.fill();
    }
  });
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function Machine() {
  const group = useRef<Group>(null);
  const screen = useMemo(() => createCodeScreen(), []);
  const keys = useMemo(() => keyboardTexture(), []);
  const last = useRef(0);
  // The canvas lets clicks through to the cover, so follow the pointer on the window.
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    document.fonts.ready.then(() => screen.draw(0));
    const move = (e: PointerEvent) => {
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1 };
    };
    window.addEventListener('pointermove', move);
    return () => {
      window.removeEventListener('pointermove', move);
      screen.texture.dispose();
      keys.dispose();
    };
  }, [screen, keys]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (t - last.current > 1 / 20) {
      last.current = t;
      screen.draw(t);
    }
    const g = group.current;
    if (!g) return;
    // floating, and leaning gently towards the pointer
    g.position.y = Math.sin(t * 0.9) * 0.07;
    g.rotation.y += (-0.62 + pointer.current.x * 0.18 - g.rotation.y) * 0.05;
    g.rotation.x += (0.2 - pointer.current.y * 0.08 - g.rotation.x) * 0.05;
    g.rotation.z = Math.sin(t * 0.7) * 0.015;
  });

  const aluminium = { color: '#d6d8dc', metalness: 0.92, roughness: 0.28, envMapIntensity: 1.3 } as const;

  return (
    <group ref={group} rotation={[0.2, -0.62, 0]}>
      {/* base */}
      <RoundedBox args={[3.1, 0.09, 2.15]} radius={0.04} smoothness={4}>
        <meshStandardMaterial {...aluminium} />
      </RoundedBox>
      <mesh position={[0, 0.046, -0.32]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.72, 1.0]} />
        <meshStandardMaterial map={keys} roughness={0.7} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.0465, 0.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.2, 0.72]} />
        <meshStandardMaterial color="#b9bbc0" metalness={1} roughness={0.22} />
      </mesh>

      {/* lid, hinged on the back edge, opened at about 106° */}
      <group position={[0, 0.045, -1.06]} rotation={[-0.28, 0, 0]}>
        <RoundedBox args={[3.1, 2.06, 0.055]} radius={0.04} smoothness={4} position={[0, 1.03, 0]}>
          <meshStandardMaterial {...aluminium} />
        </RoundedBox>
        <mesh position={[0, 1.03, 0.0285]}>
          <planeGeometry args={[3.0, 1.97]} />
          <meshStandardMaterial color="#050506" roughness={0.15} metalness={0.4} />
        </mesh>
        <mesh position={[0, 1.06, 0.029]}>
          <planeGeometry args={[2.86, 1.79]} />
          <meshBasicMaterial map={screen.texture} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/** The silver laptop floating in front of the cover. Loaded lazily, only on the cover. */
export default function Laptop() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ fov: 26, position: [0, 1.1, 8.4] }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      // Decorative: clicks must reach the cover underneath (its corner can be grabbed).
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[-4, 5, 6]} intensity={1.4} />
      <pointLight position={[3.5, 0.5, -2]} intensity={40} color="#c21a22" distance={12} />
      <Environment resolution={256}>
        {/* soft box overhead: what the silver surfaces mostly reflect */}
        <Lightformer form="rect" intensity={1.6} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[12, 12, 1]} />
        <Lightformer form="rect" intensity={2.2} position={[0, 4, 4]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} />
        <Lightformer form="rect" intensity={3} color="#c21a22" position={[5, 0.5, -1]} rotation-y={-Math.PI / 2} scale={[4, 4, 1]} />
      </Environment>
      <Machine />
    </Canvas>
  );
}
