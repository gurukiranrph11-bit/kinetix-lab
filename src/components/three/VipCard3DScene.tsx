"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { CreditCard } from "lucide-react";
import { useWebGLGuard } from "@/lib/webgl";

function useCardFaceTexture(brandName: string) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 626;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Subtle diagonal obsidian sheen
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "rgba(255, 68, 26, 0.12)");
      grad.addColorStop(0.5, "rgba(255, 255, 255, 0.02)");
      grad.addColorStop(1, "rgba(194, 69, 18, 0.14)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Brand header
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 48px system-ui, sans-serif";
      ctx.fillText(`${brandName.toUpperCase()} BLACK`, 78, 175);

      // VIP Tier line
      ctx.fillStyle = "#FF441A";
      ctx.font = "600 32px monospace";
      ctx.fillText("VIP ACCESS  •  ALL ZONES 24/7", 78, 455);

      // Pass ID
      ctx.fillStyle = "#B8AEA8";
      ctx.font = "500 26px monospace";
      ctx.fillText("PASS ID // KL-0001-BLACK", 78, 520);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }, [brandName]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return texture;
}

function VipBlackCard({
  isMobile,
  brandName,
}: {
  isMobile: boolean;
  brandName: string;
}) {
  const cardRef = useRef<THREE.Group>(null);
  const faceTexture = useCardFaceTexture(brandName);

  useFrame(({ pointer, clock }) => {
    if (!cardRef.current) return;
    const t = clock.getElapsedTime();
    const targetX = isMobile ? Math.sin(t * 0.8) * 0.08 : -pointer.y * 0.32;
    const targetY = isMobile ? Math.cos(t * 0.7) * 0.25 : pointer.x * 0.42;

    cardRef.current.rotation.x = THREE.MathUtils.lerp(
      cardRef.current.rotation.x,
      targetX,
      0.08
    );
    cardRef.current.rotation.y = THREE.MathUtils.lerp(
      cardRef.current.rotation.y,
      targetY,
      0.08
    );
  });

  return (
    <Float speed={2} rotationIntensity={0.15} floatIntensity={0.35}>
      <group ref={cardRef}>
        {/* Main Obsidian Titanium Core */}
        <RoundedBox args={[3.35, 2.05, 0.08]} radius={0.14} smoothness={4}>
          <meshStandardMaterial
            color="#150d0a"
            metalness={0.88}
            roughness={0.22}
          />
        </RoundedBox>

        {/* Translucent Liquid Glass Layer */}
        <RoundedBox args={[3.39, 2.09, 0.095]} radius={0.15} smoothness={4}>
          <meshPhysicalMaterial
            color="#ffffff"
            transparent
            opacity={0.08}
            roughness={0.08}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </RoundedBox>

        {/* Crisp Local CanvasTexture Typography Overlay */}
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[3.26, 1.98]} />
          <meshBasicMaterial map={faceTexture} transparent />
        </mesh>

        {/* Metallic Orange-Red Top Accent Bar */}
        <mesh position={[0, 0.82, 0.051]}>
          <boxGeometry args={[2.9, 0.035, 0.015]} />
          <meshStandardMaterial
            color="#FF441A"
            emissive="#FF441A"
            emissiveIntensity={1.6}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>

        {/* Metallic Gold/Amber Smart Chip */}
        <mesh position={[-1.12, 0.12, 0.052]}>
          <boxGeometry args={[0.42, 0.3, 0.016]} />
          <meshStandardMaterial
            color="#d97706"
            metalness={0.95}
            roughness={0.18}
          />
        </mesh>

        {/* Glowing Energy Core Emblem */}
        <mesh position={[1.18, 0.42, 0.052]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial
            color="#FF441A"
            emissive="#FF441A"
            emissiveIntensity={2.1}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function VipCard3DScene({
  brandName = "KINETIX LAB",
}: {
  brandName?: string;
}) {
  const { mounted, webglSupported, isMobile } = useWebGLGuard();

  if (!mounted || !webglSupported) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-[#160E0B]/80 border border-white/10 p-4 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF441A]/20 border border-[#FF441A]/45 text-[#FF441A] mb-2">
          <CreditCard className="h-5 w-5" />
        </div>
        <p className="font-display text-sm font-extrabold tracking-wider text-white uppercase">
          {brandName} BLACK
        </p>
        <p className="font-mono-metric text-[11px] text-[#B8AEA8] mt-1">
          VIP ACCESS • ALL ZONES 24/7
        </p>
      </div>
    );
  }

  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.5]}
      camera={{ position: [0, 0, 4.1], fov: 38 }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 4, 4]} intensity={1.8} color="#fff2eb" />
      <pointLight position={[-2.5, -1.5, 3]} intensity={2.2} color="#FF441A" />
      <pointLight position={[2.5, 2, -2]} intensity={1.5} color="#C24512" />

      <VipBlackCard isMobile={isMobile} brandName={brandName} />

      <Sparkles
        count={isMobile ? 10 : 22}
        scale={[4, 2.5, 1.5]}
        size={isMobile ? 1.2 : 1.7}
        speed={0.4}
        color="#FF441A"
      />
    </Canvas>
  );
}
