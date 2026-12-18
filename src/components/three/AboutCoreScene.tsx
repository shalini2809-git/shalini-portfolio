"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const MEMBRANE_VERTEX = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying float vWave;

  void main() {
    vec3 p = position;
    float w1 = sin(p.x * 2.2 + uTime * 0.7) * cos(p.y * 2.4 - uTime * 0.55);
    float w2 = cos(p.z * 2.8 + uTime * 0.65) * 0.5;
    float disp = (w1 + w2) * 0.14;
    p += normal * disp;

    vWave = disp;
    vPos = p;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const MEMBRANE_FRAGMENT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  varying float vWave;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = vec3(0.0, 0.0, 1.0);
    float fresnel = pow(1.0 - abs(dot(N, V)), 2.2);

    vec3 cyan = vec3(0.0, 0.85, 1.0);
    vec3 blue = vec3(0.09, 0.42, 1.0);
    vec3 violet = vec3(0.47, 0.33, 1.0);
    vec3 graphite = vec3(0.05, 0.08, 0.13);

    float band = smoothstep(-1.4, 1.4, vPos.y + vWave * 2.2);
    vec3 edge = mix(cyan, mix(blue, violet, band), 0.55);
    vec3 col = mix(graphite, edge, fresnel * 0.92 + 0.12);
    gl_FragColor = vec4(col, 0.96);
  }
`;

function OrganicIntelligenceForm() {
  const groupRef = useRef<THREE.Group>(null);
  const synapseRef = useRef<THREE.LineSegments>(null);

  const membraneMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: MEMBRANE_VERTEX,
        fragmentShader: MEMBRANE_FRAGMENT,
        uniforms: { uTime: { value: 0 } },
        wireframe: false,
      }),
    []
  );

  // Braided organic neural ribbons representing human curiosity & learning
  const { ribbonGeoA, ribbonGeoB, filamentPos } = useMemo(() => {
    const mkCurve = (phase: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 80; i++) {
        const t = i / 80;
        const angle = t * Math.PI * 3.5 + phase;
        const r = 1.45 + Math.sin(t * Math.PI * 2) * 0.38;
        pts.push(
          new THREE.Vector3(
            Math.cos(angle) * r,
            (t - 0.5) * 3.2,
            Math.sin(angle) * r
          )
        );
      }
      return new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(pts),
        90,
        0.024,
        8,
        false
      );
    };

    const segs: number[] = [];
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      const y = (t - 0.5) * 3.0;
      const a1 = t * Math.PI * 3.5;
      const a2 = a1 + Math.PI;
      const r = 1.45 + Math.sin(t * Math.PI * 2) * 0.38;
      segs.push(
        Math.cos(a1) * r, y, Math.sin(a1) * r,
        Math.cos(a2) * r, y, Math.sin(a2) * r
      );
    }

    return {
      ribbonGeoA: mkCurve(0),
      ribbonGeoB: mkCurve(Math.PI),
      filamentPos: new Float32Array(segs),
    };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    membraneMat.uniforms.uTime.value = t;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.16;
      groupRef.current.rotation.z = Math.sin(t * 0.22) * 0.08;
    }
    if (synapseRef.current) {
      synapseRef.current.rotation.y = -t * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Sculpted organic computational core (torus knot — distinct from Hero neural graph) */}
      <mesh material={membraneMat} scale={0.78}>
        <torusKnotGeometry args={[1.05, 0.32, 128, 24, 2, 3]} />
      </mesh>

      {/* Dual helical cognitive ribbons */}
      <mesh geometry={ribbonGeoA}>
        <meshStandardMaterial
          color="#C8D5E0"
          emissive="#00D9FF"
          emissiveIntensity={0.65}
          metalness={0.92}
          roughness={0.18}
        />
      </mesh>
      <mesh geometry={ribbonGeoB}>
        <meshStandardMaterial
          color="#C8D5E0"
          emissive="#7955FF"
          emissiveIntensity={0.65}
          metalness={0.92}
          roughness={0.18}
        />
      </mesh>

      {/* Cross-linking synaptic bridges */}
      <lineSegments ref={synapseRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={filamentPos.length / 3}
            array={filamentPos}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#176BFF" transparent opacity={0.42} />
      </lineSegments>
    </group>
  );
}

export default function AboutCoreScene() {
  return (
    <div className="h-[340px] w-full sm:h-[400px] lg:h-[440px]">
      <Canvas camera={{ position: [0, 0, 5.8], fov: 42 }} dpr={[1, 1.6]}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 5, 5]} intensity={1.2} color="#F2F5FA" />
        <pointLight position={[-4, 2, 3]} intensity={1.1} color="#00D9FF" />
        <pointLight position={[4, -2, 2]} intensity={0.95} color="#7955FF" />
        <OrganicIntelligenceForm />
      </Canvas>
    </div>
  );
}
