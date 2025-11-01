"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Line,
  Points,
  PointMaterial,
  Stars,
} from "@react-three/drei";
import * as THREE from "three";

const Rings = ({
  radius,
  color,
  speed,
  offset,
}: {
  radius: number;
  color: string;
  speed: number;
  offset: number;
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const segments = 128;
    for (let i = 0; i <= segments; i += 1) {
      const theta = (i / segments) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * radius,
          Math.sin(theta) * radius,
          Math.sin(theta * 3) * 0.2,
        ),
      );
    }
    return pts;
  }, [radius]);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = offset + clock.getElapsedTime() * speed;
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.2) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <Line
        points={points}
        color={color}
        lineWidth={0.6}
        transparent
        opacity={0.6}
      />
    </group>
  );
};

const SparkParticles = () => {
  const positions = useMemo(() => {
    const count = 2200;
    const range = 5.5;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      arr[i] = (Math.random() - 0.5) * range * 2;
      arr[i + 1] = (Math.random() - 0.5) * range * 2;
      arr[i + 2] = (Math.random() - 0.5) * range * 2;
    }
    return arr;
  }, []);

  return (
    <Points positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#c4b5fd"
        size={0.015}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
};

const CoreGem = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime();
      meshRef.current.rotation.x = t * 0.4;
      meshRef.current.rotation.y = t * 0.6;
      meshRef.current.position.y = Math.sin(t * 1.2) * 0.12;
    }
  });

  return (
    <mesh ref={meshRef} castShadow>
      <icosahedronGeometry args={[1.4, 0]} />
      <meshStandardMaterial
        color="#c084fc"
        metalness={0.35}
        roughness={0.2}
        emissive="#7c3aed"
        emissiveIntensity={0.35}
      />
    </mesh>
  );
};

const Halo = () => (
  <Float speed={1.3} rotationIntensity={0.55} floatIntensity={0.7}>
    <mesh scale={[2.35, 2.35, 2.35]}>
      <torusGeometry args={[1, 0.12, 32, 180]} />
      <meshStandardMaterial
        color="#6366f1"
        emissive="#312e81"
        emissiveIntensity={0.45}
        roughness={0.1}
        metalness={0.8}
      />
    </mesh>
  </Float>
);

const FloatingFragments = () => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const time = clock.getElapsedTime();
    for (let i = 0; i < 12; i += 1) {
      const angle = (i / 12) * Math.PI * 2 + time * 0.4;
      const radius = 3.2 + Math.sin(time * 0.6 + i) * 0.25;
      dummy.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 1.1) * 0.9,
        Math.sin(angle) * radius,
      );
      dummy.rotation.set(
        angle + time * 0.2,
        angle * 1.2,
        Math.sin(time + i) * 0.8,
      );
      const scale = 0.18 + (Math.sin(time * 1.5 + i) + 1) * 0.08;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, 12]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#4338ca"
        metalness={0.2}
        roughness={0.25}
        emissive="#4338ca"
        emissiveIntensity={0.25}
      />
    </instancedMesh>
  );
};

export default function HeroCanvas() {
  return (
    <div className="hero-canvas relative isolate h-[440px] w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 shadow-[0_0_120px_-40px_rgba(99,102,241,0.65)] sm:h-[540px] lg:h-[600px]">
      <Canvas
        shadows
        camera={{ position: [0, 0, 8], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <color attach="background" args={["transparent"]} />
          <hemisphereLight args={["#e0e7ff", "#1e1b4b", 0.8]} />
          <directionalLight
            position={[3, 5, 6]}
            intensity={1.5}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <spotLight
            position={[-5, -4, -6]}
            intensity={1.1}
            angle={0.4}
            penumbra={1}
            color="#a855f7"
          />

          <group>
            <SparkParticles />
            <Halo />
            <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.9}>
              <CoreGem />
            </Float>
            <FloatingFragments />
            <Rings
              radius={2.6}
              color="#6366f1"
              speed={0.18}
              offset={Math.PI * 0.15}
            />
            <Rings
              radius={3.4}
              color="#f472b6"
              speed={-0.12}
              offset={Math.PI * 0.35}
            />
          </group>

          <Stars
            radius={40}
            depth={20}
            count={1100}
            factor={4}
            saturation={0}
            fade
            speed={0.6}
          />

          <OrbitControls enableZoom={false} enablePan={false} />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-x-10 bottom-0 h-32 rounded-full bg-gradient-to-t from-violet-500/20 via-violet-500/10 to-transparent blur-3xl" />
    </div>
  );
}
