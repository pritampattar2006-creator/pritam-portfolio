"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars } from "@react-three/drei";
import * as THREE from "three";

type ShapeProps = {
  position: [number, number, number];
  color: string;
  geometry: "icosahedron" | "torus" | "octahedron";
  speed?: number;
  distort?: number;
  scale?: number;
};

function FloatingShape({ position, color, geometry, speed = 1, distort = 0.4, scale = 1 }: ShapeProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15 * speed;
      meshRef.current.rotation.y += delta * 0.22 * speed;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.4}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {geometry === "icosahedron" && <icosahedronGeometry args={[1, 1]} />}
        {geometry === "torus" && <torusGeometry args={[0.6, 0.24, 32, 100]} />}
        {geometry === "octahedron" && <octahedronGeometry args={[0.85, 0]} />}
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={distort}
          speed={2}
          roughness={0.15}
          metalness={0.7}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.35,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.25,
        0.04
      );
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#00e5ff" />
      <pointLight position={[-5, -4, -3]} intensity={30} color="#7c4dff" />
      <pointLight position={[0, -5, 2]} intensity={20} color="#f4b544" />

      <FloatingShape position={[2.4, 0.8, -1]} color="#00e5ff" geometry="icosahedron" speed={1} distort={0.4} scale={1.1} />
      <FloatingShape position={[-2.6, -0.8, -2]} color="#7c4dff" geometry="torus" speed={1.3} distort={0.3} scale={1} />
      <FloatingShape position={[1.2, -1.8, -1.5]} color="#f4b544" geometry="octahedron" speed={0.8} distort={0.5} scale={0.8} />
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <Stars radius={60} depth={50} count={2000} factor={3} saturation={0} fade speed={1} />
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
