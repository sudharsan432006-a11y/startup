'use client';

import React, { useRef, Suspense, useLayoutEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollData {
  value: number;
}

const WatchModel = ({ scrollDataRef }: { scrollDataRef: React.RefObject<ScrollData> }) => {
  const group = useRef<THREE.Group>(null);
  const internalGears = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!group.current || !scrollDataRef.current) return;

    const p = scrollDataRef.current.value;

    // Smooth rotation mapping
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, p * Math.PI * 2, 0.05);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, Math.sin(p * Math.PI) * 1.5, 0.05);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, p * Math.PI * 0.25, 0.05);

    // Position mapping
    const targetX = Math.cos(p * Math.PI) * 1.5;
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, targetX, 0.05);

    // Scale effect
    const targetScale = 1.3 - Math.abs(Math.sin(p * Math.PI)) * 0.2;
    group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, targetScale, 0.05));

    // Internal gears rotation
    if (internalGears.current) {
        internalGears.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={group} dispose={null}>
      {/* Main Rugged Case - Octagonal/Technical Shape */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1.1, 1.15, 0.4, 8]} />
        <meshStandardMaterial
            color="#1a1a1a"
            metalness={0.9}
            roughness={0.2}
            envMapIntensity={1}
        />
      </mesh>

      {/* Top Bezel - Detailed with bolts */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[1.12, 1.12, 0.05, 8]} />
        <meshStandardMaterial color="#2a2a2a" metalness={1} roughness={0.1} />
      </mesh>

      {/* Bolts on Bezel */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <mesh key={i} position={[
            Math.cos(i * Math.PI / 4) * 0.95,
            0.23,
            Math.sin(i * Math.PI / 4) * 0.95
        ]}>
          <cylinderGeometry args={[0.04, 0.04, 0.02, 6]} />
          <meshStandardMaterial color="#444" metalness={1} />
        </mesh>
      ))}

      {/* Internal Mechanism / Skeletonized View */}
      <group ref={internalGears} position={[0, 0.1, 0]}>
        {/* Gear 1 */}
        <mesh position={[0.2, 0, 0.2]} rotation={[Math.PI/2, 0, 0]}>
            <torusGeometry args={[0.3, 0.05, 16, 32]} />
            <meshStandardMaterial color="#ff4500" emissive="#ff4500" emissiveIntensity={0.5} />
        </mesh>
        {/* Gear 2 */}
        <mesh position={[-0.3, -0.05, -0.1]} rotation={[Math.PI/2, 0, 0.5]}>
            <cylinderGeometry args={[0.4, 0.4, 0.05, 12]} />
            <meshStandardMaterial color="#333" metalness={1} />
        </mesh>
        {/* Decorative Grid */}
        <mesh rotation={[Math.PI/2, 0, 0]} position={[0, -0.08, 0]}>
            <planeGeometry args={[1.5, 1.5]} />
            <meshStandardMaterial color="#050505" wireframe />
        </mesh>
      </group>

      {/* Crystal / Glass - Using Transmission for high-end look */}
      <mesh position={[0, 0.25, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.9, 64]} />
        <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.1}
            chromaticAberration={0.02}
            anisotropy={0.1}
            distortion={0}
            distortionScale={0}
            temporalDistortion={0}
            clearcoat={1}
            color="#ffffff"
        />
      </mesh>

      {/* Side Control Crown - Technical with orange ring */}
      <group position={[1.15, 0, 0]} rotation={[0, 0, Math.PI/2]}>
        <mesh>
            <cylinderGeometry args={[0.15, 0.15, 0.2, 32]} />
            <meshStandardMaterial color="#111" metalness={1} />
        </mesh>
        <mesh position={[0, 0.11, 0]}>
            <torusGeometry args={[0.12, 0.02, 16, 32]} />
            <meshStandardMaterial color="#ff4500" emissive="#ff4500" emissiveIntensity={2} />
        </mesh>
      </group>

      {/* Straps - Industrial Segmented Design */}
      {[1.3, -1.3].map((z, sideIndex) => (
        <group key={sideIndex} position={[0, -0.05, z]} rotation={[sideIndex === 0 ? 0.15 : -0.15, 0, 0]}>
            {/* Segmented Strap Links */}
            {[0, 0.4, 0.8].map((offset, linkIndex) => (
                <mesh key={linkIndex} position={[0, 0, (sideIndex === 0 ? -offset : offset)]} castShadow>
                    <boxGeometry args={[0.85, 0.25, 0.35]} />
                    <meshStandardMaterial color="#0a0a0a" roughness={0.8} />
                </mesh>
            ))}
            {/* Main Strap Body */}
            <mesh position={[0, -0.05, sideIndex === 0 ? 0.5 : -0.5]} castShadow>
                <boxGeometry args={[0.8, 0.15, 1.5]} />
                <meshStandardMaterial color="#050505" roughness={1} />
            </mesh>
        </group>
      ))}
    </group>
  );
};

const WatchScene = () => {
  const scrollData = useRef<ScrollData>({ value: 0 });

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
        onUpdate: (self) => {
          scrollData.current.value = self.progress;
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed inset-0 w-full h-screen z-0 pointer-events-none">
      <Canvas shadows camera={{ position: [0, 5, 0], fov: 35 }}>
        <color attach="background" args={['#000000']} />

        {/* Dramatic Lighting */}
        <ambientLight intensity={0.2} />
        <spotLight position={[5, 10, 5]} angle={0.2} penumbra={1} intensity={10} castShadow color="#ffffff" />
        <pointLight position={[-3, 2, -3]} intensity={5} color="#ff4500" />
        <pointLight position={[3, -2, 3]} intensity={3} color="#ffffff" />

        <Suspense fallback={null}>
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
            <WatchModel scrollDataRef={scrollData} />
          </Float>
          <Environment preset="studio" />
          <ContactShadows position={[0, -1.2, 0]} opacity={0.6} scale={10} blur={2.5} far={4} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default WatchScene;
