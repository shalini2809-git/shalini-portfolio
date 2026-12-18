"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// TECH SPARK ACADEMY: Expanding Neural Knowledge Lattice (education, curiosity, human growth)
function KnowledgeLattice() {
  const groupRef = useRef<THREE.Group>(null);

  const { pts, segs } = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    // Multi-tier branching tree / synaptic knowledge burst
    nodes.push(new THREE.Vector3(0, -1.1, 0));
    const tier1 = 5;
    for (let i = 0; i < tier1; i++) {
      const a = (i / tier1) * Math.PI * 2;
      nodes.push(new THREE.Vector3(Math.cos(a) * 0.9, -0.15, Math.sin(a) * 0.9));
    }
    const tier2 = 10;
    for (let i = 0; i < tier2; i++) {
      const a = (i / tier2) * Math.PI * 2 + 0.3;
      const r = 1.45 + (i % 2) * 0.3;
      nodes.push(new THREE.Vector3(Math.cos(a) * r, 0.85, Math.sin(a) * r));
    }
    const lines: number[] = [];
    // root -> tier1
    for (let i = 1; i <= tier1; i++) {
      lines.push(nodes[0].x, nodes[0].y, nodes[0].z, nodes[i].x, nodes[i].y, nodes[i].z);
    }
    // tier1 -> tier2
    for (let i = 0; i < tier2; i++) {
      const parent = 1 + Math.floor(i / 2);
      const child = 1 + tier1 + i;
      lines.push(
        nodes[parent].x, nodes[parent].y, nodes[parent].z,
        nodes[child].x, nodes[child].y, nodes[child].z
      );
      const next = 1 + tier1 + ((i + 1) % tier2);
      lines.push(
        nodes[child].x, nodes[child].y, nodes[child].z,
        nodes[next].x, nodes[next].y, nodes[next].z
      );
    }
    const pArr = new Float32Array(nodes.length * 3);
    nodes.forEach((n, idx) => {
      pArr[idx * 3] = n.x;
      pArr[idx * 3 + 1] = n.y;
      pArr[idx * 3 + 2] = n.z;
    });
    return { pts: pArr, segs: new Float32Array(lines) };
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.24;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={pts.length / 3} array={pts} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#00D9FF" size={0.2} sizeAttenuation transparent opacity={0.95} />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={segs.length / 3} array={segs} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color="#C8D5E0" transparent opacity={0.55} />
      </lineSegments>
      <mesh position={[0, -1.1, 0]}>
        <octahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial color="#F2F5FA" emissive="#00D9FF" emissiveIntensity={1.1} metalness={0.9} roughness={0.14} />
      </mesh>
    </group>
  );
}

// ZENTAVIX PRIVATE LIMITED: Modular Algorithmic Systems Architecture
function ModularSystems() {
  const groupRef = useRef<THREE.Group>(null);
  const blocks = useMemo(
    () => [
      { pos: [-0.9, 0.35, 0], size: [0.62, 1.35, 0.62] as [number, number, number], phase: 0 },
      { pos: [0, 0.1, 0.25], size: [0.78, 0.78, 0.78] as [number, number, number], phase: 1.2 },
      { pos: [0.92, -0.25, -0.15], size: [0.58, 1.45, 0.58] as [number, number, number], phase: 2.4 },
      { pos: [-0.15, -0.78, -0.35], size: [1.35, 0.36, 0.55] as [number, number, number], phase: 3.1 },
      { pos: [0.22, 0.92, -0.25], size: [1.1, 0.28, 0.48] as [number, number, number], phase: 4.2 },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.2;
      groupRef.current.children.forEach((child, i) => {
        const b = blocks[i];
        if (b) child.position.y = b.pos[1] + Math.sin(t * 1.1 + b.phase) * 0.12;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {blocks.map((b, i) => (
        <mesh key={i} position={b.pos as [number, number, number]}>
          <boxGeometry args={b.size} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#151D29" : "#C8D5E0"}
            emissive={i === 1 ? "#176BFF" : i === 2 ? "#7955FF" : "#000000"}
            emissiveIntensity={i === 1 ? 0.55 : i === 2 ? 0.45 : 0}
            metalness={0.9}
            roughness={i % 2 === 0 ? 0.34 : 0.16}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function CompanyEmblemScene({
  type,
}: {
  type: "spark" | "zentavix";
}) {
  return (
    <div className="h-[190px] w-full sm:h-[210px]">
      <Canvas camera={{ position: [0, 0.2, 4.6], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 4, 4]} intensity={1.3} color="#F2F5FA" />
        <pointLight
          position={[-3, 2, 2]}
          intensity={1.1}
          color={type === "spark" ? "#00D9FF" : "#176BFF"}
        />
        <pointLight position={[3, -2, 2]} intensity={0.9} color="#7955FF" />
        {type === "spark" ? <KnowledgeLattice /> : <ModularSystems />}
      </Canvas>
    </div>
  );
}
