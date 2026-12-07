"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Box } from "lucide-react";
import { FLOOR_ZONES } from "@/data/kinetixData";
import { useWebGLGuard } from "@/lib/webgl";

interface FloorTour3DSceneProps {
  activeZoneId: string;
  onSelectZone: (id: string) => void;
}

const ZONE_COORDS: Record<string, [number, number, number]> = {
  "powerlifting-turf": [-2.3, 0, -1.2],
  "cardio-deck": [2.3, 0, -1.2],
  "olympic-pool": [-2.3, 0, 1.3],
  "recovery-sauna": [2.3, 0, 1.3],
};

function CameraRig({ activeZoneId }: { activeZoneId: string }) {
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(({ camera }) => {
    const coord = ZONE_COORDS[activeZoneId] ?? [0, 0, 0];
    const desiredPos = new THREE.Vector3(
      coord[0] * 0.55 + 4.4,
      4.4,
      coord[2] * 0.55 + 5.2
    );
    const desiredTarget = new THREE.Vector3(coord[0] * 0.5, 0.15, coord[2] * 0.5);

    camera.position.lerp(desiredPos, 0.05);
    targetLook.current.lerp(desiredTarget, 0.06);
    camera.lookAt(targetLook.current);
  });

  return null;
}

function ZonePlate({
  id,
  position,
  active,
  hovered,
  onSelect,
  onHover,
  children,
}: {
  id: string;
  position: [number, number, number];
  active: boolean;
  hovered: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  children: React.ReactNode;
}) {
  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Zone Slab */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[3.9, 0.16, 2.1]} />
        <meshStandardMaterial
          color={active ? "#26150f" : "#18100c"}
          metalness={0.65}
          roughness={0.35}
        />
      </mesh>

      {/* Glowing Perimeter Frame */}
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.92, 2.12]} />
        <meshBasicMaterial
          color="#FF441A"
          wireframe
          transparent
          opacity={active ? 0.9 : hovered ? 0.6 : 0.2}
        />
      </mesh>

      {children}
    </group>
  );
}

function FloorplanModel({
  activeZoneId,
  hoveredZoneId,
  onSelectZone,
  onHoverZone,
}: {
  activeZoneId: string;
  hoveredZoneId: string | null;
  onSelectZone: (id: string) => void;
  onHoverZone: (id: string | null) => void;
}) {
  const waterRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (waterRef.current) {
      waterRef.current.position.y =
        0.15 + Math.sin(clock.getElapsedTime() * 2) * 0.015;
    }
  });

  return (
    <group>
      {/* Master Architectural Base */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[9.4, 0.14, 5.4]} />
        <meshStandardMaterial color="#0e0806" metalness={0.8} roughness={0.4} />
      </mesh>

      {/* 1. Powerlifting Turf */}
      <ZonePlate
        id="powerlifting-turf"
        position={ZONE_COORDS["powerlifting-turf"]}
        active={activeZoneId === "powerlifting-turf"}
        hovered={hoveredZoneId === "powerlifting-turf"}
        onSelect={onSelectZone}
        onHover={onHoverZone}
      >
        {/* Sprint lane */}
        <mesh position={[0, 0.18, 0.55]}>
          <boxGeometry args={[3.4, 0.03, 0.55]} />
          <meshStandardMaterial
            color="#2c160e"
            emissive="#FF441A"
            emissiveIntensity={activeZoneId === "powerlifting-turf" ? 0.35 : 0.1}
          />
        </mesh>
        {/* 3 Squat Racks */}
        {[-1.1, 0, 1.1].map((x) => (
          <group key={x} position={[x, 0.48, -0.45]}>
            <mesh position={[-0.22, 0, 0]}>
              <boxGeometry args={[0.06, 0.65, 0.06]} />
              <meshStandardMaterial color="#FF441A" metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh position={[0.22, 0, 0]}>
              <boxGeometry args={[0.06, 0.65, 0.06]} />
              <meshStandardMaterial color="#FF441A" metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.3, 0]}>
              <boxGeometry args={[0.55, 0.04, 0.05]} />
              <meshStandardMaterial color="#e5e0dd" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </ZonePlate>

      {/* 2. Cardio Deck */}
      <ZonePlate
        id="cardio-deck"
        position={ZONE_COORDS["cardio-deck"]}
        active={activeZoneId === "cardio-deck"}
        hovered={hoveredZoneId === "cardio-deck"}
        onSelect={onSelectZone}
        onHover={onHoverZone}
      >
        {[-1.2, -0.4, 0.4, 1.2].map((x) => (
          <group key={x} position={[x, 0.28, -0.25]}>
            <mesh>
              <boxGeometry args={[0.45, 0.14, 0.85]} />
              <meshStandardMaterial color="#2a211e" metalness={0.7} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.22, -0.32]}>
              <boxGeometry args={[0.42, 0.32, 0.08]} />
              <meshStandardMaterial
                color="#FF441A"
                emissive="#FF441A"
                emissiveIntensity={activeZoneId === "cardio-deck" ? 0.8 : 0.25}
              />
            </mesh>
          </group>
        ))}
      </ZonePlate>

      {/* 3. Olympic Pool */}
      <ZonePlate
        id="olympic-pool"
        position={ZONE_COORDS["olympic-pool"]}
        active={activeZoneId === "olympic-pool"}
        hovered={hoveredZoneId === "olympic-pool"}
        onSelect={onSelectZone}
        onHover={onHoverZone}
      >
        <mesh ref={waterRef} position={[0, 0.15, 0]}>
          <boxGeometry args={[3.4, 0.08, 1.55]} />
          <meshStandardMaterial
            color="#155e75"
            emissive="#0ea5e9"
            emissiveIntensity={activeZoneId === "olympic-pool" ? 0.55 : 0.22}
            roughness={0.12}
            metalness={0.4}
          />
        </mesh>
        {[-0.4, 0, 0.4].map((z) => (
          <mesh key={z} position={[0, 0.2, z]}>
            <boxGeometry args={[3.2, 0.02, 0.04]} />
            <meshStandardMaterial color="#FF441A" emissive="#FF441A" emissiveIntensity={0.6} />
          </mesh>
        ))}
      </ZonePlate>

      {/* 4. Recovery & Sauna */}
      <ZonePlate
        id="recovery-sauna"
        position={ZONE_COORDS["recovery-sauna"]}
        active={activeZoneId === "recovery-sauna"}
        hovered={hoveredZoneId === "recovery-sauna"}
        onSelect={onSelectZone}
        onHover={onHoverZone}
      >
        {/* Cedar Sauna Cabin */}
        <mesh position={[-0.75, 0.45, 0]}>
          <boxGeometry args={[1.6, 0.58, 1.3]} />
          <meshStandardMaterial
            color="#7A2B0C"
            emissive="#C24512"
            emissiveIntensity={activeZoneId === "recovery-sauna" ? 0.65 : 0.25}
            roughness={0.5}
          />
        </mesh>
        {/* Dual Cold Plunge Tubs */}
        {[0.55, 1.25].map((x) => (
          <mesh key={x} position={[x, 0.28, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 0.24, 20]} />
            <meshStandardMaterial
              color="#164e63"
              emissive="#38bdf8"
              emissiveIntensity={activeZoneId === "recovery-sauna" ? 0.5 : 0.2}
            />
          </mesh>
        ))}
      </ZonePlate>
    </group>
  );
}

export default function FloorTour3DScene({
  activeZoneId,
  onSelectZone,
}: FloorTour3DSceneProps) {
  const { mounted, webglSupported, isMobile } = useWebGLGuard();
  const [hoveredZoneId, setHoveredZoneId] = useState<string | null>(null);
  const zone = FLOOR_ZONES.find((z) => z.id === activeZoneId) ?? FLOOR_ZONES[0];
  const displayZone =
    FLOOR_ZONES.find((z) => z.id === (hoveredZoneId ?? activeZoneId)) ?? zone;

  if (!mounted || !webglSupported) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF441A]/15 border border-[#FF441A]/40 text-[#FF441A] mb-3">
          <Box className="h-7 w-7" />
        </div>
        <h3 className="font-display text-xl font-bold text-white">{zone.name}</h3>
        <p className="mt-2 max-w-md text-sm text-[#B8AEA8]">{zone.description}</p>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        camera={{ position: [5.5, 4.6, 6.2], fov: 38 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[6, 8, 5]} intensity={1.3} color="#ffe3d4" />
        <pointLight position={[-3, 3, -2]} intensity={1.8} color="#FF441A" />
        <pointLight position={[3, 3, 2]} intensity={1.5} color="#C24512" />

        <CameraRig activeZoneId={activeZoneId} />
        <FloorplanModel
          activeZoneId={activeZoneId}
          hoveredZoneId={hoveredZoneId}
          onSelectZone={onSelectZone}
          onHoverZone={setHoveredZoneId}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2.4}
        />
      </Canvas>

      {/* Pure React Liquid Glass Zone HUD Badge outside Canvas */}
      <div className="pointer-events-none absolute bottom-14 left-4 right-4 flex items-center justify-between gap-2">
        <div className="liquid-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 border-[#FF441A]/50">
          <span className="h-2 w-2 rounded-full bg-[#FF441A] animate-pulse" />
          <span className="font-display text-xs font-bold text-white">
            {displayZone.name}
          </span>
          <span className="font-mono-metric text-[10px] text-[#B8AEA8]">
            {hoveredZoneId ? "• Click wing to inspect" : "• Active wing"}
          </span>
        </div>
      </div>
    </div>
  );
}
