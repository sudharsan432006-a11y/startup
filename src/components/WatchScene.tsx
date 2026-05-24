'use client';

import React, { useRef, Suspense, useLayoutEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WatchModel = ({ scrollProgress }: { scrollProgress: { value: number } }) => {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;

    const p = scrollProgress.value;

    // Rotation mapping - more dynamic
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, p * Math.PI * 2, 0.05);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, Math.sin(p * Math.PI) * 2, 0.05);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, p * Math.PI * 0.5, 0.05);

    // Position mapping
    const targetX = Math.cos(p * Math.PI) * 2;
    const targetY = Math.sin(p * Math.PI) * 0.5;
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, targetX, 0.05);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, targetY, 0.05);

    // Scale effect
    const targetScale = 1.2 - Math.abs(Math.sin(p * Math.PI)) * 0.3;
    group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, targetScale, 0.05));
  });

  return (
    <group ref={group} dispose={null}>
      {/* Rugged Watch Body - Layered for detail */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1, 1.1, 0.3, 8]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Inner Frame */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.9, 0.9, 0.35, 8]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Bezel Ring */}
      <mesh position={[0, 0.18, 0]} rotation={[Math.PI/2, 0, 0]}>
        <torusGeometry args={[0.88, 0.04, 16, 64]} />
        <meshStandardMaterial color="#333" metalness={1} roughness={0.05} />
      </mesh>

      {/* Screen Interface - Glows slightly */}
      <mesh position={[0, 0.2, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.82, 64]} />
        <meshStandardMaterial
          color="#000"
          metalness={1}
          roughness={0}
          emissive="#003366"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Side Guards / Buttons */}
      {[0, Math.PI/2, Math.PI, Math.PI * 1.5].map((angle, i) => (
        <mesh key={i} position={[Math.cos(angle)*1.05, 0, Math.sin(angle)*1.05]} rotation={[0, -angle, 0]}>
          <boxGeometry args={[0.1, 0.2, 0.2]} />
          <meshStandardMaterial color={i === 1 ? "#ff6600" : "#222"} metalness={0.8} />
        </mesh>
      ))}

      {/* Straps - Curving away */}
      <group position={[0, 0, 1.2]} rotation={[0.2, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.8, 0.2, 1.8]} />
          <meshStandardMaterial color="#050505" roughness={1} />
        </mesh>
        {/* Strap Texture/Indents */}
        <mesh position={[0, 0.11, 0]}>
            <boxGeometry args={[0.6, 0.02, 1.4]} />
            <meshStandardMaterial color="#111" />
        </mesh>
      </group>

      <group position={[0, 0, -1.2]} rotation={[-0.2, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.8, 0.2, 1.8]} />
          <meshStandardMaterial color="#050505" roughness={1} />
        </mesh>
        <mesh position={[0, 0.11, 0]}>
            <boxGeometry args={[0.6, 0.02, 1.4]} />
            <meshStandardMaterial color="#111" />
        </mesh>
      </group>
    </group>
  );
};

const WatchScene = () => {
  const scrollProgress = useRef({ value: 0 });

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
        onUpdate: (self) => {
          scrollProgress.current.value = self.progress;
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed inset-0 w-full h-screen z-20 pointer-events-none">
      <Canvas shadows camera={{ position: [0, 6, 0], fov: 30 }}>
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={0.1} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={3} castShadow />
        <pointLight position={[-5, 5, 5]} intensity={2} color="#ffffff" />
        <pointLight position={[5, -5, 5]} intensity={1.5} color="#4444ff" />

        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.1} floatIntensity={0.1}>
            <WatchModel scrollProgress={scrollProgress.current} />
          </Float>
          <Environment preset="night" />
          <ContactShadows position={[0, -0.6, 0]} opacity={0.8} scale={15} blur={2} far={4} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default WatchScene;
