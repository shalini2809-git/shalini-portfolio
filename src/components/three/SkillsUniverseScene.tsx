"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { SKILL_CATEGORIES } from "@/data/profile";

interface TensorNode {
  skill: string;
  categoryId: string;
  position: [number, number, number];
  color: string;
}

const DOMAIN_COLORS: Record<string, string> = {
  ai: "#00D9FF",
  data: "#176BFF",
  automation: "#7955FF",
  presentation: "#C8D5E0",
};

// Layered neural tensor lattice (distinct from Hero neural graph & About organic core)
function TensorSkillMatrix({ activeCategory }: { activeCategory: string }) {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo<TensorNode[]>(() => {
    const list: TensorNode[] = [];
    // Four stacked computational planes — one per expertise domain
    SKILL_CATEGORIES.forEach((cat, layerIdx) => {
      const y = (layerIdx - 1.5) * 1.15;
      const count = cat.skills.length;
      cat.skills.forEach((skill, i) => {
        const x = (i - (count - 1) / 2) * 1.55;
        const z = Math.sin(i * 1.4 + layerIdx * 0.9) * 1.15;
        list.push({
          skill,
          categoryId: cat.id,
          position: [x, y, z],
          color: DOMAIN_COLORS[cat.id] ?? "#00D9FF",
        });
      });
    });
    return list;
  }, []);

  const linePositions = useMemo(() => {
    const segs: number[] = [];
    // Intra-layer horizontal synaptic paths + vertical cross-layer data links
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const active =
          activeCategory === "all" ||
          a.categoryId === activeCategory ||
          b.categoryId === activeCategory;
        if (!active) continue;
        const d = Math.hypot(
          a.position[0] - b.position[0],
          a.position[1] - b.position[1],
          a.position[2] - b.position[2]
        );
        if ((a.categoryId === b.categoryId && d < 2.6) || d < 1.95) {
          segs.push(...a.position, ...b.position);
        }
      }
    }
    return new Float32Array(segs);
  }, [nodes, activeCategory]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.065;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Horizontal computational coordinate planes */}
      {[-1.72, -0.57, 0.57, 1.72].map((y, idx) => (
        <mesh key={idx} position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.4, 3.1]} />
          <meshBasicMaterial
            color={Object.values(DOMAIN_COLORS)[idx] ?? "#176BFF"}
            transparent
            opacity={0.03}
            wireframe
          />
        </mesh>
      ))}

      {/* Synaptic filament connections */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00D9FF"
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Nodes */}
      {nodes.map((node) => {
        const isHighlighted =
          activeCategory === "all" || node.categoryId === activeCategory;
        return (
          <group key={node.skill} position={node.position}>
            <mesh rotation={[0.4, 0.4, 0]}>
              <boxGeometry
                args={
                  isHighlighted ? [0.16, 0.16, 0.16] : [0.09, 0.09, 0.09]
                }
              />
              <meshStandardMaterial
                color={isHighlighted ? "#F2F5FA" : "#3A4658"}
                emissive={isHighlighted ? node.color : "#080D17"}
                emissiveIntensity={isHighlighted ? 1.1 : 0.1}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
            <Html
              center
              distanceFactor={7.8}
              zIndexRange={[10, 0]}
              style={{
                pointerEvents: "none",
                transition: "opacity 0.25s ease",
                opacity: isHighlighted ? 1 : 0.2,
              }}
            >
              <span
                className={`whitespace-nowrap border px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] ${
                  isHighlighted
                    ? "border-[#00D9FF]/45 bg-[#080D17]/92 text-[#F2F5FA] shadow-[0_0_16px_rgba(0,217,255,0.22)]"
                    : "border-[#C8D5E0]/10 bg-[#030407]/70 text-[#5B6B7F]"
                }`}
              >
                {node.skill}
              </span>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export default function SkillsUniverseScene({
  activeCategory,
}: {
  activeCategory: string;
}) {
  return (
    <div className="relative h-[380px] w-full overflow-hidden border border-[#C8D5E0]/15 bg-[#030407] sm:h-[440px] lg:h-[500px]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(23,107,255,0.12)_0%,transparent_66%)]" />
      <Canvas camera={{ position: [0, 1.35, 7.6], fov: 44 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 4, 5]} intensity={1.1} color="#00D9FF" />
        <pointLight position={[-5, -2, 3]} intensity={0.95} color="#7955FF" />
        <TensorSkillMatrix activeCategory={activeCategory} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI * 0.22}
          maxPolarAngle={Math.PI * 0.72}
        />
      </Canvas>
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 border border-[#C8D5E0]/16 bg-[#080D17]/88 px-4 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#C8D5E0]">
        Drag to inspect tensor layers · Filter domains below
      </div>
    </div>
  );
}
