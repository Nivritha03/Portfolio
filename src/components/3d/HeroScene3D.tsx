"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, TorusKnot, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { usePortfolioTheme } from "@/context/ThemeContext";

function InteractiveOrb({ color }: { color: string }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.4;
      meshRef.current.rotation.y += delta * 0.6;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={1.2} floatIntensity={1.5}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.15 : 1}
      >
        <TorusKnot args={[1, 0.32, 128, 32]}>
          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 0.6 : 0.25}
            distort={0.4}
            speed={2}
            roughness={0.15}
            metalness={0.85}
            wireframe={false}
          />
        </TorusKnot>
      </mesh>
    </Float>
  );
}

function OrbitingRing({ color }: { color: string }) {
  const ringRef = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.3;
      ringRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
      <torusGeometry args={[2.2, 0.02, 16, 100]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.8}
        roughness={0.2}
      />
    </mesh>
  );
}

export function HeroScene3D() {
  const { accentHex } = usePortfolioTheme();

  return (
    <div className="w-full h-full min-h-[360px] sm:min-h-[420px] relative">
      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color={accentHex} />
        
        <InteractiveOrb color={accentHex} />
        <OrbitingRing color={accentHex} />
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 2.5}
        />
      </Canvas>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 pointer-events-none text-[10px] font-mono tracking-widest uppercase text-white/40 bg-black/40 px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm">
        Drag to inspect 3D core
      </div>
    </div>
  );
}
