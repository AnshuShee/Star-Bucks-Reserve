"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";

function GoldDustParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const count = 130;
    const pos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const lightGold = new THREE.Color("#FCF6BA");
    const champagneGold = new THREE.Color("#D4AF37");

    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 45.164) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      pos[i * 3] = (r1 - 0.5) * 15;
      pos[i * 3 + 1] = (r2 - 0.5) * 11;
      pos[i * 3 + 2] = (r3 - 0.5) * 8 - 1.5;

      const c = i % 2 === 0 ? lightGold : champagneGold;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return { geometry: geo, material: mat };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  // Zero-upload GPU transform drift (no per-frame BufferAttribute upload)
  useFrame((state) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const t = state.clock.elapsedTime;
    pts.rotation.y = t * 0.025;
    pts.position.y = Math.sin(t * 0.28) * 0.22;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

export function Reserve3DCanvas() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-85"
    >
      <Canvas
        dpr={[1, 1.25]}
        camera={{ position: [0, 0, 6.5], fov: 40 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <GoldDustParticles />
      </Canvas>
    </div>
  );
}
