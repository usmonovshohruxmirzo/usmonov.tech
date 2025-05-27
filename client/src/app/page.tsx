"use client";

import { Box, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React from "react";

export default function Home() {
  return (
    <Canvas style={{ height: "100vh", width: "100%" }}>
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      <OrbitControls />
      <Box>
        <meshStandardMaterial attach="material" color="orange" />
      </Box>
    </Canvas>
  );
}
