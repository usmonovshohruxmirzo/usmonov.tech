"use client";

import { Box, Environment, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import React, { useRef } from "react";
import { Mesh } from "three";

function RotatingBox({ x, y, z }: { x: number; y: number; z: number }) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.7;
    }
  });

  return (
    <Box ref={meshRef} args={[1, 1, 1]} position={[x, y, z]}>
      <meshPhysicalMaterial
        color="#f0f"
        metalness={1}
        roughness={0.05}
        clearcoat={1}
        clearcoatRoughness={0.1}
        envMapIntensity={2}
        reflectivity={1}
      />
    </Box>
  );
}

export default function Home() {
  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <Canvas camera={{ position: [2, 2, 4], fov: 45 }}>
        {/* HDR Environment for realistic reflections */}
        <Environment preset="warehouse" background={false} />

        {/* Base ambient light */}
        <ambientLight intensity={0.1} />

        {/* Main key light */}
        <directionalLight position={[5, 5, 5]} intensity={2} color="#ffeedd" />

        {/* Fill light */}
        <pointLight position={[-5, 2, -5]} intensity={1} color="#aaccff" />

        {/* Top rim light */}
        <spotLight
          position={[0, 8, -2]}
          intensity={1.5}
          angle={0.4}
          penumbra={1}
          color="#ffffff"
        />

        <OrbitControls
          enableZoom={true}
          enablePan={true}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
        />
        <RotatingBox x={0} y={0} z={0} />
        <RotatingBox x={2} y={0} z={0} />
        <RotatingBox x={-2} y={0} z={0} />
      </Canvas>
    </div>
  );
}
