"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Stars } from "@react-three/drei";
import * as THREE from "three";

function RotatingEarth() {
  const earthRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <Sphere ref={earthRef} args={[1.5, 64, 64]}>
      <MeshDistortMaterial
        color="#020617"
        emissive="#10b981"
        emissiveIntensity={0.6}
        wireframe={true}
        distort={0.1}
        speed={1}
      />
    </Sphere>
  );
}

export default function CyberGlobe() {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <RotatingEarth />
      </Canvas>
    </div>
  );
}
