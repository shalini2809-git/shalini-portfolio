"use client";

import { MutableRefObject, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const VOLUMETRIC_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const VOLUMETRIC_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    float vertical = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.12, vUv.y);
    float center = 1.0 - abs(vUv.x - 0.5) * 2.0;
    float beam = pow(max(center, 0.0), 3.2);
    float pulse = 0.88 + 0.12 * sin(uTime * 0.8 + vUv.y * 5.0);
    float alpha = beam * vertical * pulse * uIntensity;
    // Controlled Neural Cyan -> Electric Blue -> Quantum Violet computational shaft
    vec3 cyan = vec3(0.0, 0.85, 1.0);
    vec3 violet = vec3(0.47, 0.33, 1.0);
    vec3 platinum = vec3(0.95, 0.96, 0.98);
    vec3 tint = mix(cyan, violet, vUv.y);
    vec3 col = mix(platinum, tint, 0.42);
    gl_FragColor = vec4(col, alpha);
  }
`;

const LIQUID_CHROME_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vNoise;

  void main() {
    vec3 p = position;
    float waveA = sin(p.x * 2.8 + uTime * 1.1) * cos(p.y * 2.5 - uTime * 0.85);
    float waveB = sin(p.z * 3.1 + uTime * 0.9) * cos(p.x * 2.1 + uTime * 0.7);
    float displacement = (waveA * 0.6 + waveB * 0.4) * (0.09 + uMorph * 0.14);
    vec3 displaced = p + normal * displacement;

    vNoise = displacement;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const LIQUID_CHROME_FRAGMENT = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vNoise;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);

    // Procedural studio softbox reflections (pure monochrome chrome)
    vec3 R = reflect(-V, N);
    float topBand = smoothstep(0.15, 0.85, R.y) * 0.95;
    float horizonStripe = exp(-abs(R.y + 0.08 * sin(uTime * 0.5)) * 9.0) * 0.85;
    float rimLight = smoothstep(0.35, 0.98, abs(R.x)) * 0.5;
    float sideSpec = pow(max(dot(N, normalize(vec3(0.7, 0.6, 0.5))), 0.0), 18.0);

    float luminance = 0.07 + topBand * 0.56 + horizonStripe * 0.62 + rimLight * 0.28 + fresnel * 0.72 + sideSpec * 0.52;
    luminance += vNoise * 0.85;
    vec3 chrome = vec3(clamp(luminance, 0.04, 1.0));
    vec3 cyan = vec3(0.0, 0.85, 1.0);
    vec3 violet = vec3(0.47, 0.33, 1.0);
    vec3 irid = mix(cyan, violet, clamp(R.y * 0.5 + 0.5, 0.0, 1.0));
    vec3 col = mix(chrome, irid, fresnel * 0.38);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const FLOOR_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorld = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FLOOR_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  varying vec2 vUv;
  varying vec3 vWorld;

  void main() {
    float dist = length(vWorld.xz);
    float radialFade = exp(-dist * dist * 0.018);

    // Mirror-like elongated white aperture reflection cast from monolith
    float xBand = exp(-vWorld.x * vWorld.x * 0.32);
    float zTrail = smoothstep(-0.5, 4.5, vWorld.z) * exp(-max(vWorld.z - 2.0, 0.0) * 0.16);
    float shimmer = 0.9 + 0.1 * sin(vWorld.z * 2.2 - uTime * 0.7);
    float monolithRefl = xBand * zTrail * shimmer * 0.24 * uReveal;

    // Ultra-subtle architectural stone joint lines
    float gx = smoothstep(0.992, 1.0, abs(cos(vWorld.x * 1.15)));
    float gz = smoothstep(0.992, 1.0, abs(cos(vWorld.z * 1.15)));
    float joints = max(gx, gz) * 0.045 * radialFade;

    float base = 0.02 * radialFade + monolithRefl * 0.9 + joints;
    vec3 col = vec3(base * 0.82, base * 0.94, base * 1.15);
    gl_FragColor = vec4(col, 1.0);
  }
`;

interface MonolithProps {
  progressRef: MutableRefObject<number>;
  simplified: boolean;
}

function VoidArchitecture({ progressRef, simplified }: MonolithProps) {
  const rootRef = useRef<THREE.Group>(null);
  const outerFrameRef = useRef<THREE.Group>(null);
  const innerLayerARef = useRef<THREE.Group>(null);
  const innerLayerBRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const shardsRef = useRef<THREE.Group>(null);
  const portalBladesRef = useRef<THREE.Group>(null);

  const { pointer, camera } = useThree();

  const volumetricMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VOLUMETRIC_VERTEX,
        fragmentShader: VOLUMETRIC_FRAGMENT,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0.22 },
        },
      }),
    []
  );

  const chromeCoreMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: LIQUID_CHROME_VERTEX,
        fragmentShader: LIQUID_CHROME_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uMorph: { value: 0 },
        },
      }),
    []
  );

  const floorMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: FLOOR_VERTEX,
        fragmentShader: FLOOR_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uReveal: { value: 1 },
        },
      }),
    []
  );

  // Six portal architectural slab target offsets during expansion phase
  const portalTargets = useMemo(
    () => [
      { pos: [-3.4, 1.55, 1.15], rot: [0.05, 0.42, 0.0], size: [0.22, 2.5, 0.55] as [number, number, number] },
      { pos: [3.35, 1.25, 0.85], rot: [-0.08, -0.4, 0.04], size: [1.35, 0.24, 0.5] as [number, number, number] },
      { pos: [-2.65, -0.95, 1.55], rot: [0.12, 0.5, -0.04], size: [0.85, 1.2, 0.22] as [number, number, number] },
      { pos: [2.85, -1.05, 1.35], rot: [-0.06, -0.35, 0.06], size: [1.15, 0.9, 0.18] as [number, number, number] },
      { pos: [-1.45, 2.2, 0.4], rot: [0.18, 0.28, -0.15], size: [0.95, 0.55, 0.36] as [number, number, number] },
      { pos: [1.55, -2.05, 0.7], rot: [-0.14, -0.22, 0.02], size: [0.45, 1.65, 0.28] as [number, number, number] },
    ],
    []
  );

  const fragments = useMemo(() => {
    const count = simplified ? 10 : 22;
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2;
      const dist = 3.6 + ((i * 37) % 100) / 100 * 3.8;
      const y = -2.4 + ((i * 53) % 100) / 100 * 5.2;
      const z = -1.2 + Math.sin(a * 2.1) * 2.6;
      return {
        x: Math.cos(a) * dist,
        y,
        z,
        sx: 0.06 + ((i * 19) % 10) / 60,
        sy: 0.45 + ((i * 29) % 10) / 12,
        sz: 0.05 + ((i * 13) % 10) / 65,
        ry: a * 0.7,
        speed: 0.2 + ((i * 11) % 7) * 0.08,
      };
    });
  }, [simplified]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const rawP = THREE.MathUtils.clamp(progressRef.current, 0, 1);

    // Phase curves:
    // 0.00 -> 0.22: Opening rise from darkness
    // 0.22 -> 0.72: Layers separate & 6 portals expand spatially
    // 0.72 -> 1.00: Everything converges back into one monumental form & dims
    const split =
      rawP < 0.72
        ? THREE.MathUtils.smoothstep(rawP, 0.14, 0.56)
        : 1 - THREE.MathUtils.smoothstep(rawP, 0.72, 0.96);

    const fadeEnd = 1 - THREE.MathUtils.smoothstep(rawP, 0.88, 1.0) * 0.86;

    volumetricMat.uniforms.uTime.value = t;
    volumetricMat.uniforms.uIntensity.value = (0.19 + split * 0.16) * fadeEnd;

    chromeCoreMat.uniforms.uTime.value = t;
    chromeCoreMat.uniforms.uMorph.value = split;

    floorMat.uniforms.uTime.value = t;
    floorMat.uniforms.uReveal.value = fadeEnd;

    // Subtle pointer camera parallax + scroll depth traversal
    const targetCamX = pointer.x * 0.55;
    const targetCamY = 0.25 + pointer.y * 0.35 + (rawP - 0.5) * 0.4;
    const targetCamZ = 10.6 - Math.sin(rawP * Math.PI) * 1.9 + (rawP > 0.82 ? (rawP - 0.82) * 8 : 0);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, Math.min(1, delta * 2.2));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, Math.min(1, delta * 2.2));
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, Math.min(1, delta * 2.0));
    camera.lookAt(0, 0.1, 0);

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        (rawP - 0.5) * 0.68 + Math.sin(t * 0.18) * 0.08 + pointer.x * 0.1,
        Math.min(1, delta * 2.5)
      );
    }

    if (outerFrameRef.current) {
      outerFrameRef.current.position.y = Math.sin(t * 0.38) * 0.08;
      // Gently part outer pillars as layers separate
      const left = outerFrameRef.current.children[0];
      const right = outerFrameRef.current.children[1];
      const top = outerFrameRef.current.children[2];
      const bottom = outerFrameRef.current.children[3];
      if (left) left.position.x = -1.95 - split * 0.85;
      if (right) right.position.x = 1.95 + split * 0.85;
      if (top) top.position.y = 2.75 + split * 0.55;
      if (bottom) bottom.position.y = -2.75 - split * 0.42;
    }

    if (innerLayerARef.current) {
      innerLayerARef.current.position.z = -0.35 - split * 1.45;
      innerLayerARef.current.rotation.z = split * 0.24 + Math.sin(t * 0.25) * 0.03;
    }

    if (innerLayerBRef.current) {
      innerLayerBRef.current.position.z = 0.35 + split * 1.25;
      innerLayerBRef.current.rotation.z = -split * 0.18 - Math.cos(t * 0.22) * 0.025;
    }

    if (coreMeshRef.current) {
      coreMeshRef.current.rotation.y = t * 0.26 + rawP * 2.2;
      coreMeshRef.current.rotation.x = t * 0.14;
      const coreScale = 1.0 - split * 0.22 + (rawP > 0.72 ? (rawP - 0.72) * 0.65 : 0);
      coreMeshRef.current.scale.setScalar(Math.max(0.55, coreScale));
    }

    if (portalBladesRef.current) {
      portalBladesRef.current.children.forEach((child, idx) => {
        const target = portalTargets[idx];
        child.position.x = target.pos[0] * split;
        child.position.y = target.pos[1] * split + Math.sin(t * 0.55 + idx) * 0.08 * split;
        child.position.z = target.pos[2] * split;
        child.rotation.x = target.rot[0] * split;
        child.rotation.y = target.rot[1] * split + Math.sin(t * 0.3 + idx * 1.1) * 0.12 * split;
        child.rotation.z = target.rot[2] * split;
        const s = 0.001 + split * 0.999;
        child.scale.set(s, s, s);
      });
    }

    if (shardsRef.current) {
      shardsRef.current.children.forEach((shard, i) => {
        const f = fragments[i];
        shard.position.y = f.y + Math.sin(t * f.speed + i) * 0.22;
        shard.rotation.y = f.ry + t * 0.12 * (i % 2 === 0 ? 1 : -1);
      });
    }
  });

  return (
    <>
      <color attach="background" args={["#030407"]} />
      <fog attach="fog" args={["#030407", 9, 26]} />

      {/* Controlled NEURALVERSE computational lighting */}
      <ambientLight intensity={0.25} color="#C8D5E0" />
      <directionalLight position={[0, 10, 6]} intensity={2.0} color="#F2F5FA" />
      <directionalLight position={[-8, 3, -5]} intensity={1.15} color="#00D9FF" />
      <directionalLight position={[8, 2, -3]} intensity={0.95} color="#7955FF" />
      <pointLight position={[0, 0, 1.8]} intensity={3.2} distance={14} color="#176BFF" />

      <group ref={rootRef} position={[0, 0.35, 0]}>
        {/* Outer Hollow Obsidian Stone Monolith (4 separated architectural beams) */}
        <group ref={outerFrameRef}>
          {/* Left Pillar */}
          <mesh position={[-1.95, 0, 0]}>
            <boxGeometry args={[0.78, 6.28, 1.15]} />
            <meshStandardMaterial color="#0b0b0e" roughness={0.62} metalness={0.35} />
          </mesh>
          {/* Right Pillar */}
          <mesh position={[1.95, 0, 0]}>
            <boxGeometry args={[0.78, 6.28, 1.15]} />
            <meshStandardMaterial color="#0b0b0e" roughness={0.62} metalness={0.35} />
          </mesh>
          {/* Top Lintel */}
          <mesh position={[0, 2.75, 0]}>
            <boxGeometry args={[4.68, 0.78, 1.15]} />
            <meshStandardMaterial color="#101014" roughness={0.52} metalness={0.45} />
          </mesh>
          {/* Bottom Plinth */}
          <mesh position={[0, -2.75, 0]}>
            <boxGeometry args={[4.68, 0.78, 1.15]} />
            <meshStandardMaterial color="#09090b" roughness={0.58} metalness={0.4} />
          </mesh>
        </group>

        {/* Inner Architectural Layer A — Reflective Brushed Chrome Frame */}
        <group ref={innerLayerARef} position={[0, 0, -0.35]}>
          <mesh position={[-1.38, 0, 0]}>
            <boxGeometry args={[0.09, 4.45, 0.36]} />
            <meshStandardMaterial color="#d4d4d8" metalness={0.96} roughness={0.18} />
          </mesh>
          <mesh position={[1.38, 0, 0]}>
            <boxGeometry args={[0.09, 4.45, 0.36]} />
            <meshStandardMaterial color="#d4d4d8" metalness={0.96} roughness={0.18} />
          </mesh>
          <mesh position={[0, 2.18, 0]}>
            <boxGeometry args={[2.86, 0.09, 0.36]} />
            <meshStandardMaterial color="#f4f4f5" metalness={0.98} roughness={0.12} />
          </mesh>
          <mesh position={[0, -2.18, 0]}>
            <boxGeometry args={[2.86, 0.09, 0.36]} />
            <meshStandardMaterial color="#a1a1aa" metalness={0.94} roughness={0.22} />
          </mesh>
        </group>

        {/* Inner Architectural Layer B — Counter-shifting dark mirror aperture */}
        <group ref={innerLayerBRef} position={[0, 0, 0.35]}>
          <mesh position={[-1.08, 0, 0]}>
            <boxGeometry args={[0.05, 3.65, 0.14]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={0.45}
              metalness={1}
              roughness={0.08}
            />
          </mesh>
          <mesh position={[1.08, 0, 0]}>
            <boxGeometry args={[0.05, 3.65, 0.14]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={0.45}
              metalness={1}
              roughness={0.08}
            />
          </mesh>
          <mesh position={[0, 1.8, 0]}>
            <boxGeometry args={[2.22, 0.04, 0.14]} />
            <meshStandardMaterial color="#e4e4e7" metalness={0.98} roughness={0.1} />
          </mesh>
          <mesh position={[0, -1.8, 0]}>
            <boxGeometry args={[2.22, 0.04, 0.14]} />
            <meshStandardMaterial color="#e4e4e7" metalness={0.98} roughness={0.1} />
          </mesh>
        </group>

        {/* Central Transforming Liquid-Chrome Architectural Sculpture (Faceted Polyhedron, NOT a sphere) */}
        <mesh ref={coreMeshRef} material={chromeCoreMat}>
          <octahedronGeometry args={[1.08, simplified ? 2 : 3]} />
        </mesh>

        {/* Six Spatial Portal Architectural Slabs */}
        <group ref={portalBladesRef}>
          {portalTargets.map((pt, i) => (
            <group key={i}>
              <mesh>
                <boxGeometry args={pt.size} />
                <meshStandardMaterial
                  color={i % 2 === 0 ? "#18181b" : "#e4e4e7"}
                  metalness={i % 2 === 0 ? 0.65 : 0.96}
                  roughness={i % 2 === 0 ? 0.35 : 0.16}
                />
              </mesh>
              <mesh position={[0, 0, pt.size[2] * 0.52]}>
                <planeGeometry args={[pt.size[0] * 0.85, pt.size[1] * 0.85]} />
                <meshBasicMaterial
                  color="#ffffff"
                  transparent
                  opacity={i % 2 === 0 ? 0.12 : 0.06}
                  side={THREE.DoubleSide}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* Controlled White Volumetric Light Shafts passing through hollow monolith */}
        <mesh position={[0, 0.4, -0.8]} material={volumetricMat}>
          <planeGeometry args={[3.4, 9.5]} />
        </mesh>
        <mesh position={[0, 0.4, -0.8]} rotation={[0, Math.PI / 4, 0]} material={volumetricMat}>
          <planeGeometry args={[2.8, 9.5]} />
        </mesh>

        {/* Suspended Angular Metallic Fragments */}
        <group ref={shardsRef}>
          {fragments.map((f, i) => (
            <mesh key={i} position={[f.x, f.y, f.z]} rotation={[0.1, f.ry, 0.04]}>
              <boxGeometry args={[f.sx, f.sy, f.sz]} />
              <meshStandardMaterial
                color={i % 3 === 0 ? "#e4e4e7" : "#1c1c20"}
                metalness={i % 3 === 0 ? 0.95 : 0.6}
                roughness={i % 3 === 0 ? 0.16 : 0.45}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* Reflective Black Obsidian Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -3.25, 0]}
        material={floorMat}
      >
        <planeGeometry args={[60, 60]} />
      </mesh>
    </>
  );
}

export default function VoidMonolithScene({
  progressRef,
  simplified = false,
}: {
  progressRef: MutableRefObject<number>;
  simplified?: boolean;
}) {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0.25, 10.6], fov: 40, near: 0.1, far: 60 }}
        dpr={simplified ? [1, 1.25] : [1, 1.75]}
        gl={{ antialias: !simplified, powerPreference: "high-performance" }}
      >
        <VoidArchitecture progressRef={progressRef} simplified={simplified} />
      </Canvas>
    </div>
  );
}
