"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const STREAM_VERTEX = /* glsl */ `
  attribute float aProgress;
  varying float vProgress;
  void main() {
    vProgress = aProgress;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const STREAM_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uOffset;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vProgress;

  void main() {
    float wave = fract(vProgress - uTime * 0.14 + uOffset);
    float pulse = pow(smoothstep(0.0, 0.5, wave) * smoothstep(1.0, 0.5, wave), 2.8);
    float base = 0.08;
    float alpha = base + pulse * 0.72;
    vec3 col = mix(uColorA, uColorB, vProgress);
    gl_FragColor = vec4(col, alpha);
  }
`;

function NeuralArchitecture() {
  const rootRef = useRef<THREE.Group>(null);
  const latticeRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  // Giant multi-layer asymmetric neural graph (layers represent depth of computation)
  const { nodePositions, nodeColors, edgePositions, edgeColors, dataStreams, volumetricDust } =
    useMemo(() => {
      const layerCount = 5;
      const nodes: { p: THREE.Vector3; layer: number }[] = [];
      const colors: number[] = [];
      const cCyan = new THREE.Color("#00D9FF");
      const cBlue = new THREE.Color("#176BFF");
      const cViolet = new THREE.Color("#7955FF");
      const cSilver = new THREE.Color("#C8D5E0");

      for (let l = 0; l < layerCount; l++) {
        const count = l === 2 ? 18 : 13;
        const zBase = (l - 2) * 1.45 - 2.2;
        const xSpread = 5.4 + (l === 2 ? 1.2 : 0.4);
        const ySpread = 3.2;

        for (let i = 0; i < count; i++) {
          const seed = l * 97 + i * 31;
          const nx = (((seed * 73) % 100) / 100 - 0.5) * 2;
          const ny = (((seed * 41 + 17) % 100) / 100 - 0.5) * 2;
          const x = nx * xSpread + (l % 2 === 0 ? 0.8 : -0.4);
          const y = ny * ySpread;
          const z = zBase + Math.sin(seed * 0.25) * 0.65;
          nodes.push({ p: new THREE.Vector3(x, y, z), layer: l });

          const mixC =
            i % 5 === 0
              ? cSilver
              : l < 2
              ? cCyan
              : l === 2
              ? cBlue
              : cViolet;
          colors.push(mixC.r, mixC.g, mixC.b);
        }
      }

      const posArr = new Float32Array(nodes.length * 3);
      nodes.forEach((n, idx) => {
        posArr[idx * 3] = n.p.x;
        posArr[idx * 3 + 1] = n.p.y;
        posArr[idx * 3 + 2] = n.p.z;
      });

      const edges: number[] = [];
      const eCols: number[] = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const layerDiff = Math.abs(nodes[i].layer - nodes[j].layer);
          const d = nodes[i].p.distanceTo(nodes[j].p);
          if ((layerDiff === 1 && d < 3.6) || (layerDiff === 0 && d < 2.2)) {
            edges.push(
              nodes[i].p.x, nodes[i].p.y, nodes[i].p.z,
              nodes[j].p.x, nodes[j].p.y, nodes[j].p.z
            );
            const c =
              nodes[i].layer < 2 ? cCyan : nodes[i].layer === 2 ? cBlue : cViolet;
            eCols.push(c.r, c.g, c.b, c.r, c.g, c.b);
          }
        }
      }

      // Procedural flowing computational data streams (Bezier filaments)
      const streams = Array.from({ length: 14 }, (_, s) => {
        const yOff = ((s / 13) - 0.5) * 5.8;
        const zOff = -1.6 - (s % 4) * 1.1;
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-8.5, yOff * 0.7, zOff + 0.8),
          new THREE.Vector3(-3.2, yOff + Math.sin(s * 1.3) * 1.4, zOff),
          new THREE.Vector3(2.4, yOff * 0.85 - Math.cos(s * 0.9) * 1.3, zOff - 0.5),
          new THREE.Vector3(8.5, yOff * 1.1, zOff + 0.6),
        ]);
        const pts = curve.getPoints(72);
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        const progress = new Float32Array(pts.length);
        for (let k = 0; k < pts.length; k++) progress[k] = k / (pts.length - 1);
        geo.setAttribute("aProgress", new THREE.BufferAttribute(progress, 1));
        const mat = new THREE.ShaderMaterial({
          vertexShader: STREAM_VERTEX,
          fragmentShader: STREAM_FRAGMENT,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: {
            uTime: { value: 0 },
            uOffset: { value: s * 0.19 },
            uColorA: { value: s % 2 === 0 ? cCyan : cBlue },
            uColorB: { value: s % 3 === 0 ? cViolet : cCyan },
          },
        });
        return { geo, mat };
      });

      // Volumetric data particle field
      const dustCount = 260;
      const dust = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        dust[i * 3] = (((i * 97) % 100) / 100 - 0.5) * 18;
        dust[i * 3 + 1] = (((i * 53 + 19) % 100) / 100 - 0.5) * 10;
        dust[i * 3 + 2] = -0.5 - ((i * 29) % 100) / 100 * 9;
      }

      return {
        nodePositions: posArr,
        nodeColors: new Float32Array(colors),
        edgePositions: new Float32Array(edges),
        edgeColors: new Float32Array(eCols),
        dataStreams: streams,
        volumetricDust: dust,
      };
    }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    dataStreams.forEach((s) => {
      s.mat.uniforms.uTime.value = t;
    });

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointer.x * 0.14 + Math.sin(t * 0.12) * 0.06,
        Math.min(1, delta * 2.2)
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        pointer.y * 0.08,
        Math.min(1, delta * 2.2)
      );
    }

    if (latticeRef.current) {
      latticeRef.current.position.y = Math.sin(t * 0.25) * 0.16;
      latticeRef.current.rotation.z = Math.sin(t * 0.14) * 0.04;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Multi-layer Neural Architecture */}
      <group ref={latticeRef}>
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={nodePositions.length / 3}
              array={nodePositions}
              itemSize={3}
            />
            <bufferAttribute
              attach="attributes-color"
              count={nodeColors.length / 3}
              array={nodeColors}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.11}
            vertexColors
            transparent
            opacity={0.9}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={edgePositions.length / 3}
              array={edgePositions}
              itemSize={3}
            />
            <bufferAttribute
              attach="attributes-color"
              count={edgeColors.length / 3}
              array={edgeColors}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            vertexColors
            transparent
            opacity={0.19}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>
      </group>

      {/* Flowing Procedural Data Streams */}
      {dataStreams.map((s, i) => (
        <line key={i}>
          <primitive object={s.geo} attach="geometry" />
          <primitive object={s.mat} attach="material" />
        </line>
      ))}

      {/* Volumetric Data Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={volumetricDust.length / 3}
            array={volumetricDust}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color="#C8D5E0"
          transparent
          opacity={0.45}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Metallic Computational Angular Pylons flanking right portrait axis */}
      <group position={[2.8, 0.1, -1.8]}>
        <mesh position={[-2.2, 1.5, 0.5]} rotation={[0.2, 0.4, 0.12]}>
          <boxGeometry args={[0.06, 2.2, 0.06]} />
          <meshStandardMaterial
            color="#C8D5E0"
            emissive="#00D9FF"
            emissiveIntensity={0.45}
            metalness={0.95}
            roughness={0.16}
          />
        </mesh>
        <mesh position={[2.3, -1.35, 0.3]} rotation={[-0.18, -0.35, -0.1]}>
          <boxGeometry args={[0.05, 1.85, 0.05]} />
          <meshStandardMaterial
            color="#C8D5E0"
            emissive="#7955FF"
            emissiveIntensity={0.55}
            metalness={0.95}
            roughness={0.18}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 7.6], fov: 44 }}
        dpr={[1, 1.7]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 4, 5]} intensity={1.1} color="#F2F5FA" />
        <pointLight position={[-4, 2, 2]} intensity={1.0} color="#00D9FF" />
        <pointLight position={[5, -2, 2]} intensity={0.9} color="#7955FF" />
        <NeuralArchitecture />
      </Canvas>
    </div>
  );
}
