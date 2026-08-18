import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { Organ } from "../data/organsData";

interface OrganMeshProps {
  organ: Organ;
  isSelected: boolean;
  isDimmed: boolean;
  onSelect: (organ: Organ) => void;
  theme: "dark" | "light";
}

export const OrganMesh: React.FC<OrganMeshProps> = ({
  organ,
  isSelected,
  isDimmed,
  onSelect,
  theme,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  // Pulse animation using useFrame
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Idle float
      groupRef.current.position.y =
        organ.position3D[1] + Math.sin(time * 2 + organ.position3D[0] * 5) * 0.03;
      
      // Selected pulse
      if (isSelected) {
        const pulse = 1 + Math.sin(time * 6) * 0.08;
        groupRef.current.scale.set(
          organ.scale[0] * pulse * 1.25,
          organ.scale[1] * pulse * 1.25,
          organ.scale[2] * pulse * 1.25
        );
        groupRef.current.rotation.y = time * 1.2;
      } else if (hovered) {
        const pulse = 1 + Math.sin(time * 4) * 0.04;
        groupRef.current.scale.set(
          organ.scale[0] * pulse * 1.15,
          organ.scale[1] * pulse * 1.15,
          organ.scale[2] * pulse * 1.15
        );
        groupRef.current.rotation.y = time * 0.6;
      } else {
        groupRef.current.scale.set(
          organ.scale[0] * (isDimmed ? 0.85 : 1),
          organ.scale[1] * (isDimmed ? 0.85 : 1),
          organ.scale[2] * (isDimmed ? 0.85 : 1)
        );
        groupRef.current.rotation.y = time * 0.15 + organ.position3D[0];
      }
    }
  });

  const baseOpacity = isSelected ? 0.95 : hovered ? 0.85 : isDimmed ? 0.15 : 0.65;
  const glowIntensity = isSelected ? 3 : hovered ? 2 : isDimmed ? 0.2 : 1;

  // Custom materials based on organ ID
  const renderOrganGeometry = () => {
    switch (organ.id) {
      case "brain":
        return (
          <group>
            {/* Main Brain Sphere */}
            <mesh ref={meshRef}>
              <sphereGeometry args={[1, 32, 32]} />
              <meshStandardMaterial
                color={theme === "dark" ? organ.emissiveColor : "#4b5563"}
                emissive={organ.emissiveColor}
                emissiveIntensity={glowIntensity}
                roughness={0.1}
                metalness={0.8}
                transparent
                opacity={baseOpacity}
              />
            </mesh>
            {/* Brain Outer Wireframe */}
            <mesh scale={[1.05, 1.05, 1.05]}>
              <sphereGeometry args={[1, 16, 16]} />
              <meshBasicMaterial
                color={organ.emissiveColor}
                wireframe
                transparent
                opacity={baseOpacity * 0.4}
              />
            </mesh>
          </group>
        );

      case "heart":
        return (
          <group>
            {/* Tilted double ellipsoid heart */}
            <mesh rotation={[0.2, 0, 0.4]}>
              <sphereGeometry args={[0.9, 16, 16]} />
              <meshStandardMaterial
                color={organ.emissiveColor}
                emissive={organ.emissiveColor}
                emissiveIntensity={glowIntensity * 1.5}
                roughness={0.2}
                transparent
                opacity={baseOpacity}
              />
            </mesh>
            {/* Aorta Tube Representation */}
            <mesh position={[0.2, 0.6, -0.1]} rotation={[0.4, 0, 0.2]}>
              <cylinderGeometry args={[0.25, 0.2, 1, 8]} />
              <meshStandardMaterial
                color="#ef4444"
                emissive="#ef4444"
                emissiveIntensity={glowIntensity * 0.6}
                transparent
                opacity={baseOpacity}
              />
            </mesh>
          </group>
        );

      case "lungs":
        return (
          <group>
            {/* Left Lung Lobe */}
            <mesh position={[-0.45, 0, 0]}>
              <capsuleGeometry args={[0.4, 0.9, 8, 16]} />
              <meshStandardMaterial
                color={organ.emissiveColor}
                emissive={organ.emissiveColor}
                emissiveIntensity={glowIntensity}
                roughness={0.3}
                transparent
                opacity={baseOpacity}
              />
            </mesh>
            {/* Right Lung Lobe */}
            <mesh position={[0.45, 0, 0]}>
              <capsuleGeometry args={[0.4, 0.9, 8, 16]} />
              <meshStandardMaterial
                color={organ.emissiveColor}
                emissive={organ.emissiveColor}
                emissiveIntensity={glowIntensity}
                roughness={0.3}
                transparent
                opacity={baseOpacity}
              />
            </mesh>
            {/* Trachea Windpipe */}
            <mesh position={[0, 0.8, -0.1]}>
              <cylinderGeometry args={[0.15, 0.15, 0.8, 8]} />
              <meshStandardMaterial
                color={theme === "dark" ? "#0891b2" : "#94a3b8"}
                emissive="#0891b2"
                emissiveIntensity={glowIntensity * 0.3}
                transparent
                opacity={baseOpacity}
              />
            </mesh>
          </group>
        );

      case "liver":
        return (
          <mesh rotation={[0.1, 0, -0.45]}>
            {/* Triangular cylinder wedge representing liver */}
            <coneGeometry args={[1, 0.9, 4]} />
            <meshStandardMaterial
              color={organ.emissiveColor}
              emissive={organ.emissiveColor}
              emissiveIntensity={glowIntensity}
              roughness={0.4}
              transparent
              opacity={baseOpacity}
            />
          </mesh>
        );

      case "stomach":
        return (
          <group rotation={[0, 0.3, 0.5]}>
            {/* Curved stomach representation */}
            <mesh>
              <torusGeometry args={[0.7, 0.35, 12, 24, Math.PI * 0.95]} />
              <meshStandardMaterial
                color={organ.emissiveColor}
                emissive={organ.emissiveColor}
                emissiveIntensity={glowIntensity}
                roughness={0.2}
                transparent
                opacity={baseOpacity}
              />
            </mesh>
          </group>
        );

      case "kidneys":
        return (
          <group>
            {/* Left Kidney */}
            <mesh position={[-0.42, 0, 0]} rotation={[0.1, 0.2, 0.3]}>
              <capsuleGeometry args={[0.25, 0.45, 8, 16]} />
              <meshStandardMaterial
                color={organ.emissiveColor}
                emissive={organ.emissiveColor}
                emissiveIntensity={glowIntensity}
                roughness={0.2}
                transparent
                opacity={baseOpacity}
              />
            </mesh>
            {/* Right Kidney */}
            <mesh position={[0.42, 0, 0]} rotation={[0.1, -0.2, -0.3]}>
              <capsuleGeometry args={[0.25, 0.45, 8, 16]} />
              <meshStandardMaterial
                color={organ.emissiveColor}
                emissive={organ.emissiveColor}
                emissiveIntensity={glowIntensity}
                roughness={0.2}
                transparent
                opacity={baseOpacity}
              />
            </mesh>
          </group>
        );

      case "pancreas":
        return (
          <mesh rotation={[0.15, -0.1, -0.55]}>
            <cylinderGeometry args={[0.2, 0.3, 1.4, 8]} />
            <meshStandardMaterial
              color={organ.emissiveColor}
              emissive={organ.emissiveColor}
              emissiveIntensity={glowIntensity}
              roughness={0.5}
              transparent
              opacity={baseOpacity}
            />
          </mesh>
        );

      case "small_intestine":
        return (
          <mesh>
            {/* Dense coiled torus knot */}
            <torusKnotGeometry args={[0.6, 0.22, 100, 16, 3, 5]} />
            <meshStandardMaterial
              color={organ.emissiveColor}
              emissive={organ.emissiveColor}
              emissiveIntensity={glowIntensity}
              roughness={0.4}
              transparent
              opacity={baseOpacity}
            />
          </mesh>
        );

      case "large_intestine":
        return (
          <group>
            {/* Render a loop of segmented capsules to represent colon shape */}
            {/* Left descending colon */}
            <mesh position={[-0.55, 0, 0]}>
              <cylinderGeometry args={[0.24, 0.24, 1.4, 8]} />
              <meshStandardMaterial
                color={organ.emissiveColor}
                emissive={organ.emissiveColor}
                emissiveIntensity={glowIntensity}
                transparent
                opacity={baseOpacity}
              />
            </mesh>
            {/* Right ascending colon */}
            <mesh position={[0.55, 0, 0]}>
              <cylinderGeometry args={[0.24, 0.24, 1.4, 8]} />
              <meshStandardMaterial
                color={organ.emissiveColor}
                emissive={organ.emissiveColor}
                emissiveIntensity={glowIntensity}
                transparent
                opacity={baseOpacity}
              />
            </mesh>
            {/* Transverse colon top cross */}
            <mesh position={[0, 0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.22, 0.22, 1.1, 8]} />
              <meshStandardMaterial
                color={organ.emissiveColor}
                emissive={organ.emissiveColor}
                emissiveIntensity={glowIntensity}
                transparent
                opacity={baseOpacity}
              />
            </mesh>
          </group>
        );

      case "bladder":
        return (
          <mesh rotation={[Math.PI, 0, 0]}>
            {/* Inverted pear / cone shape */}
            <coneGeometry args={[0.8, 1.1, 16]} />
            <meshStandardMaterial
              color={organ.emissiveColor}
              emissive={organ.emissiveColor}
              emissiveIntensity={glowIntensity}
              roughness={0.15}
              transparent
              opacity={baseOpacity}
            />
          </mesh>
        );

      default:
        // Fallback generic glowing sphere
        return (
          <mesh>
            <sphereGeometry args={[0.8, 16, 16]} />
            <meshStandardMaterial
              color={organ.emissiveColor}
              emissive={organ.emissiveColor}
              emissiveIntensity={glowIntensity}
              transparent
              opacity={baseOpacity}
            />
          </mesh>
        );
    }
  };

  return (
    <group
      ref={groupRef}
      position={organ.position3D}
      onClick={(e) => {
        e.stopPropagation();
        if (!isDimmed) {
          onSelect(organ);
        }
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        if (!isDimmed) {
          setHovered(true);
          document.body.style.cursor = "pointer";
        }
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Visual Organ Render */}
      {renderOrganGeometry()}

      {/* Hover Ring Indicator */}
      {(hovered || isSelected) && !isDimmed && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.2, 1.25, 32]} />
          <meshBasicMaterial
            color={organ.emissiveColor}
            side={THREE.DoubleSide}
            transparent
            opacity={0.6}
          />
        </mesh>
      )}

      {/* Floating HTML Tooltip on hover */}
      {hovered && !isDimmed && !isSelected && (
        <Html distanceFactor={3.5} position={[0, 1.0, 0]} center>
          <div
            className={`px-3 py-1.5 rounded-lg border text-xs font-bold font-mono tracking-wider whitespace-nowrap shadow-lg animate-in fade-in duration-200 ${
              theme === "dark"
                ? "bg-slate-950/90 border-teal-500/40 text-teal-300 shadow-teal-500/10"
                : "bg-white border-blue-200 text-blue-700 shadow-slate-200"
            }`}
          >
            {organ.name}
          </div>
        </Html>
      )}
    </group>
  );
};
