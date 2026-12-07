"use client";

import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, Sparkles, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { Activity } from "lucide-react";
import { MUSCLE_GROUPS, type MuscleGroupId } from "@/data/kinetixData";
import { useWebGLGuard } from "@/lib/webgl";

interface Anatomy3DSceneProps {
  selectedId: MuscleGroupId;
  onSelect: (id: MuscleGroupId) => void;
}

interface HotspotConfig {
  id: MuscleGroupId;
  label: string;
  position: [number, number, number];
  targetRotY: number;
}

const HOTSPOTS: HotspotConfig[] = [
  { id: "chest", label: "Chest", position: [0, 0.48, 0.3], targetRotY: 0.08 },
  { id: "biceps", label: "Biceps", position: [-0.54, 0.28, 0.11], targetRotY: 0.65 },
  { id: "triceps", label: "Triceps", position: [0.54, 0.26, -0.11], targetRotY: -2.25 },
  { id: "back", label: "Back", position: [0, 0.44, -0.27], targetRotY: Math.PI },
  { id: "abs", label: "Abs", position: [0, 0.04, 0.29], targetRotY: 0.0 },
  { id: "legs", label: "Legs", position: [0.19, -0.64, 0.18], targetRotY: -0.35 },
  { id: "cardio", label: "Cardio", position: [0.11, 0.51, 0.27], targetRotY: -0.24 },
];

class AnatomyErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function HotspotMarker({
  spot,
  active,
  hovered,
  onSelect,
  onHover,
}: {
  spot: HotspotConfig;
  active: boolean;
  hovered: boolean;
  onSelect: (id: MuscleGroupId) => void;
  onHover: (id: MuscleGroupId | null) => void;
}) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const t = clock.getElapsedTime();
    const baseScale = active ? 1.24 : hovered ? 1.14 : 0.88;
    const pulse = Math.sin(t * 3.5) * (active ? 0.16 : 0.05);
    ringRef.current.scale.setScalar(baseScale + pulse);
    ringRef.current.rotation.z = t * (active ? 1.4 : 0.5);
  });

  return (
    <group position={spot.position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(spot.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(spot.id);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          onHover(null);
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[active ? 0.082 : 0.058, 18, 18]} />
        <meshStandardMaterial
          color={active ? "#FF441A" : "#C24512"}
          emissive="#FF441A"
          emissiveIntensity={active ? 2.6 : hovered ? 1.7 : 0.95}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ringRef}>
        <torusGeometry args={[0.125, 0.011, 10, 28]} />
        <meshStandardMaterial
          color="#FF441A"
          emissive="#FF441A"
          emissiveIntensity={active ? 1.9 : 0.65}
          transparent
          opacity={active ? 0.95 : 0.5}
        />
      </mesh>
    </group>
  );
}

function GLBAnatomyMesh() {
  const { scene } = useGLTF("/models/human-anatomy.glb");

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = new THREE.MeshStandardMaterial({
          color: "#2a1d18",
          metalness: 0.62,
          roughness: 0.3,
        });
      }
    });
    return clone;
  }, [scene]);

  return <primitive object={clonedScene} />;
}

function ProceduralAnatomyFallback() {
  const mat = {
    color: "#2a1d18",
    metalness: 0.62,
    roughness: 0.3,
  };

  return (
    <group>
      <mesh position={[0, 1.06, 0.01]}>
        <sphereGeometry args={[0.18, 22, 22]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      <mesh position={[0, 0.68, -0.01]}>
        <cylinderGeometry args={[0.24, 0.4, 0.22, 18]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.38, 0.27, 0.44, 20]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      <mesh position={[-0.52, 0.26, 0]} rotation={[0, 0, 0.14]}>
        <capsuleGeometry args={[0.1, 0.36, 8, 16]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      <mesh position={[0.52, 0.26, 0]} rotation={[0, 0, -0.14]}>
        <capsuleGeometry args={[0.1, 0.36, 8, 16]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.26, 0.24, 0.5, 20]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      <mesh position={[-0.17, -0.68, 0.02]}>
        <capsuleGeometry args={[0.13, 0.65, 8, 18]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      <mesh position={[0.17, -0.68, 0.02]}>
        <capsuleGeometry args={[0.13, 0.65, 8, 18]} />
        <meshStandardMaterial {...mat} />
      </mesh>
    </group>
  );
}

function AnatomyRig({
  selectedId,
  hoveredId,
  onSelect,
  onHover,
}: {
  selectedId: MuscleGroupId;
  hoveredId: MuscleGroupId | null;
  onSelect: (id: MuscleGroupId) => void;
  onHover: (id: MuscleGroupId | null) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const activeSpot = HOTSPOTS.find((h) => h.id === selectedId) ?? HOTSPOTS[0];

    // Gentle organic float
    groupRef.current.position.y = -0.16 + Math.sin(t * 1.4) * 0.025;

    // Smoothly lerp towards target anatomical angle with slight idle breathing sway
    const targetY = activeSpot.targetRotY + Math.sin(t * 0.45) * 0.09;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      0.06
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.16, 0]}>
      <AnatomyErrorBoundary fallback={<ProceduralAnatomyFallback />}>
        <Suspense fallback={<ProceduralAnatomyFallback />}>
          <GLBAnatomyMesh />
        </Suspense>
      </AnatomyErrorBoundary>

      {/* Base Pedestal Ring */}
      <mesh position={[0, -1.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.56, 0.63, 48]} />
        <meshStandardMaterial
          color="#FF441A"
          emissive="#FF441A"
          emissiveIntensity={0.95}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 7 Interactive Anatomical Hotspots */}
      {HOTSPOTS.map((spot) => (
        <HotspotMarker
          key={spot.id}
          spot={spot}
          active={selectedId === spot.id}
          hovered={hoveredId === spot.id}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}
    </group>
  );
}

export default function Anatomy3DScene({
  selectedId,
  onSelect,
}: Anatomy3DSceneProps) {
  const { mounted, webglSupported, isMobile } = useWebGLGuard();
  const [hoveredId, setHoveredId] = useState<MuscleGroupId | null>(null);
  const active = MUSCLE_GROUPS.find((m) => m.id === selectedId) ?? MUSCLE_GROUPS[0];
  const displaySpot =
    HOTSPOTS.find((h) => h.id === (hoveredId ?? selectedId)) ?? HOTSPOTS[0];

  useEffect(() => {
    if (mounted && webglSupported) {
      useGLTF.preload("/models/human-anatomy.glb");
    }
  }, [mounted, webglSupported]);

  if (!mounted || !webglSupported) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF441A]/15 border border-[#FF441A]/40 text-[#FF441A] mb-3">
          <Activity className="h-7 w-7" />
        </div>
        <p className="font-display text-lg font-bold text-white">{active.label}</p>
        <p className="font-mono-metric text-xs text-[#B8AEA8] mt-1">
          {active.anatomyFocus}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {MUSCLE_GROUPS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelect(m.id)}
              className={`rounded-full px-3 py-1 font-mono-metric text-[11px] border cursor-pointer transition-colors ${
                m.id === selectedId
                  ? "bg-[#FF441A] border-[#FF441A] text-white"
                  : "bg-white/[0.06] border-white/15 text-[#B8AEA8]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        camera={{ position: [0, 0.14, 4.8], fov: 40 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
      >
        {/* Bright Studio + #FF441A Rim Lighting */}
        <ambientLight intensity={0.95} color="#fff5ef" />
        <directionalLight position={[3.5, 5, 4]} intensity={1.9} color="#ffffff" />
        <directionalLight position={[-3.5, 2, -3]} intensity={1.3} color="#ffd0b8" />
        <pointLight position={[-2.6, 1.1, 2.2]} intensity={3.2} color="#FF441A" />
        <pointLight position={[2.4, -0.8, -2.2]} intensity={2.4} color="#C24512" />

        {/* Local Procedural Studio Environment (zero external HDR CDN network errors) */}
        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#ffffff"
            position={[0, 4, 3]}
            scale={[6, 3, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#FF441A"
            position={[-4, 1, -2]}
            scale={[4, 5, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#ffd8c4"
            position={[4, 2, 2]}
            scale={[4, 4, 1]}
            target={[0, 0, 0]}
          />
        </Environment>

        <AnatomyRig
          selectedId={selectedId}
          hoveredId={hoveredId}
          onSelect={onSelect}
          onHover={setHoveredId}
        />

        <Sparkles
          count={isMobile ? 12 : 26}
          scale={[3.4, 3.4, 2]}
          size={isMobile ? 1.3 : 1.8}
          speed={0.35}
          color="#FF441A"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          target={[0, -0.1, 0]}
          minPolarAngle={Math.PI / 3.4}
          maxPolarAngle={(Math.PI * 2.1) / 3}
        />
      </Canvas>

      {/* Pure React Liquid Glass Hotspot Badge outside Canvas */}
      <div className="pointer-events-none absolute bottom-12 left-4 right-4 flex items-center justify-between gap-2">
        <div className="liquid-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 border-[#FF441A]/50">
          <span className="h-2 w-2 rounded-full bg-[#FF441A] animate-pulse" />
          <span className="font-display text-xs font-bold text-white">
            {displaySpot.label}
          </span>
          <span className="font-mono-metric text-[10px] text-[#B8AEA8]">
            {hoveredId ? "• Click to inspect" : "• Active zone"}
          </span>
        </div>
      </div>
    </div>
  );
}
