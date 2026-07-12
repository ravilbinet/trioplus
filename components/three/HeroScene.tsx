"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Signature 3D scene: a power-grid "energy field".
 * — Wireframe terrain grid (substation floor)
 * — Vertical pylon nodes with pulsing emissive tops
 * — Current particles flowing along the grid lines
 * Lightweight: points + line segments only, no heavy geometry.
 */

const VOLT = new THREE.Color("#00D4FF");
const AMBER = new THREE.Color("#FFD400");
const INDIGO = new THREE.Color("#4F46E5");

function EnergyParticles({ count = 600 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const { positions, speeds, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40; // x
      positions[i * 3 + 1] = Math.random() * 10 - 2; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40; // z
      speeds[i] = 0.5 + Math.random() * 1.5;
      const c = Math.random() < 0.85 ? VOLT : Math.random() < 0.5 ? AMBER : INDIGO;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, speeds, colors };
  }, [count]);

  useFrame((_, delta) => {
    const pts = ref.current;
    if (!pts) return;
    const pos = pts.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += speeds[i] * delta; // drift upward like rising current
      if (pos[i * 3 + 1] > 9) pos[i * 3 + 1] = -2;
    }
    pts.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function GridFloor() {
  const ref = useRef<THREE.LineSegments>(null);

  const geometry = useMemo(() => {
    const size = 44;
    const divisions = 22;
    const step = size / divisions;
    const half = size / 2;
    const verts: number[] = [];
    for (let i = 0; i <= divisions; i++) {
      const p = -half + i * step;
      verts.push(-half, 0, p, half, 0, p); // x lines
      verts.push(p, 0, -half, p, 0, half); // z lines
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(verts, 3)
    );
    return geo;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const mat = ref.current.material as THREE.LineBasicMaterial;
    mat.opacity = 0.12 + Math.sin(clock.elapsedTime * 0.8) * 0.04;
  });

  return (
    <lineSegments ref={ref} geometry={geometry} position={[0, -2, 0]}>
      <lineBasicMaterial color={VOLT} transparent opacity={0.15} />
    </lineSegments>
  );
}

function Pylons() {
  const group = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    const arr: { x: number; z: number; h: number; phase: number }[] = [];
    for (let i = 0; i < 14; i++) {
      arr.push({
        x: (Math.random() - 0.5) * 34,
        z: (Math.random() - 0.5) * 30 - 4,
        h: 1.5 + Math.random() * 4,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    group.current?.children.forEach((child, i) => {
      const sphere = child.children[1] as THREE.Mesh | undefined;
      if (sphere) {
        const mat = sphere.material as THREE.MeshBasicMaterial;
        mat.opacity =
          0.5 + Math.sin(clock.elapsedTime * 2 + nodes[i].phase) * 0.4;
      }
    });
  });

  return (
    <group ref={group}>
      {nodes.map((n, i) => (
        <group key={i} position={[n.x, -2, n.z]}>
          {/* pylon column */}
          <mesh position={[0, n.h / 2, 0]}>
            <cylinderGeometry args={[0.02, 0.05, n.h, 6]} />
            <meshBasicMaterial color={INDIGO} transparent opacity={0.5} />
          </mesh>
          {/* pulsing node light */}
          <mesh position={[0, n.h, 0]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshBasicMaterial
              color={i % 5 === 0 ? AMBER : VOLT}
              transparent
              opacity={0.8}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CameraDrift() {
  useFrame(({ camera, clock, pointer }) => {
    const t = clock.elapsedTime;
    camera.position.x = Math.sin(t * 0.08) * 2 + pointer.x * 1.2;
    camera.position.y = 2.6 + pointer.y * 0.6;
    camera.lookAt(0, 0.5, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 2.6, 12], fov: 55 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
      aria-hidden
    >
      <fog attach="fog" args={["#05070D", 12, 34]} />
      <CameraDrift />
      <GridFloor />
      <Pylons />
      <EnergyParticles />
    </Canvas>
  );
}
