import React, { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import type { Organ } from "../data/organsData";
import { OrganMesh } from "./OrganMesh";

// Sub-component to manage background particles that float inside the laboratory scanner
const LaboratoryParticles = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 120;
  
  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 5; // X
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8; // Y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5; // Z
    }
    return pos;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      const positionsArray = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        // Slow drifting movement
        positionsArray[i * 3 + 1] += 0.003; // Drift up
        positionsArray[i * 3] += Math.sin(time + i) * 0.001; // Sway
        
        // Reset if floats too high
        if (positionsArray[i * 3 + 1] > 4) {
          positionsArray[i * 3 + 1] = -4;
        }
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#14b8a6"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
};

// Component to render a stylized holographic humanoid silhouette mesh
const HolographicMannequin = ({ theme }: { theme: "dark" | "light" }) => {
  const materialColor = theme === "dark" ? "#14b8a6" : "#2563eb";
  const meshOpacity = theme === "dark" ? 0.06 : 0.08;
  const wireOpacity = theme === "dark" ? 0.12 : 0.18;

  return (
    <group>
      {/* Head */}
      <mesh position={[0, 2.3, 0]}>
        <sphereGeometry args={[0.55, 16, 16]} />
        <meshBasicMaterial color={materialColor} wireframe transparent opacity={wireOpacity} />
      </mesh>
      
      {/* Neck */}
      <mesh position={[0, 1.85, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 0.35, 12]} />
        <meshBasicMaterial color={materialColor} transparent opacity={meshOpacity} />
      </mesh>

      {/* Chest / Torso cage */}
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.7, 0.55, 1.6, 16, 4]} />
        <meshBasicMaterial color={materialColor} wireframe transparent opacity={wireOpacity} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.68, 0.53, 1.58, 8]} />
        <meshBasicMaterial color={materialColor} transparent opacity={meshOpacity} />
      </mesh>

      {/* Pelvis */}
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.55, 0.5, 0.5, 16]} />
        <meshBasicMaterial color={materialColor} wireframe transparent opacity={wireOpacity} />
      </mesh>

      {/* Left Arm */}
      <group position={[-0.95, 0.9, 0]} rotation={[0, 0, 0.15]}>
        <mesh position={[0, -0.4, 0]}>
          <capsuleGeometry args={[0.13, 0.8, 4, 8]} />
          <meshBasicMaterial color={materialColor} wireframe transparent opacity={wireOpacity} />
        </mesh>
      </group>

      {/* Right Arm */}
      <group position={[0.95, 0.9, 0]} rotation={[0, 0, -0.15]}>
        <mesh position={[0, -0.4, 0]}>
          <capsuleGeometry args={[0.13, 0.8, 4, 8]} />
          <meshBasicMaterial color={materialColor} wireframe transparent opacity={wireOpacity} />
        </mesh>
      </group>

      {/* Left Leg */}
      <mesh position={[-0.32, -1.1, 0]}>
        <capsuleGeometry args={[0.18, 1.4, 4, 8]} />
        <meshBasicMaterial color={materialColor} wireframe transparent opacity={wireOpacity} />
      </mesh>

      {/* Right Leg */}
      <mesh position={[0.32, -1.1, 0]}>
        <capsuleGeometry args={[0.18, 1.4, 4, 8]} />
        <meshBasicMaterial color={materialColor} wireframe transparent opacity={wireOpacity} />
      </mesh>
      
      {/* Bio-scanner ground ring */}
      <mesh position={[0, -2.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 1.6, 64]} />
        <meshBasicMaterial color={materialColor} transparent opacity={wireOpacity * 2} />
      </mesh>
      <mesh position={[0, -2.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 1.22, 32]} />
        <meshBasicMaterial color={materialColor} transparent opacity={wireOpacity} />
      </mesh>
    </group>
  );
};

// Smooth Camera Controller that interpolates camera focus/lookAt targets
interface CameraControllerProps {
  selectedOrgan: Organ | null;
  overviewCameraMode: "front" | "back";
}

const CameraController: React.FC<CameraControllerProps> = ({
  selectedOrgan,
  overviewCameraMode,
}) => {
  const { camera } = useThree();
  
  // Keep track of target coordinates to interpolate towards
  const targetCamPos = useRef(new THREE.Vector3(0, 0, 6.5));
  const targetLookAt = useRef(new THREE.Vector3(0, 0.4, 0));

  useEffect(() => {
    if (selectedOrgan) {
      // Zoom in to the organ position, offset slightly forward on Z
      const [x, y, z] = selectedOrgan.position3D;
      targetCamPos.current.set(x, y, z + 2.0);
      targetLookAt.current.set(x, y, z);
    } else {
      // Reset back to overview mode based on front/back toggle
      const zOffset = overviewCameraMode === "back" ? -6.5 : 6.5;
      targetCamPos.current.set(0, 0.4, zOffset);
      targetLookAt.current.set(0, 0.4, 0);
    }
  }, [selectedOrgan, overviewCameraMode]);

  useFrame(() => {
    // Smoothly interpolate (lerp) camera position
    camera.position.lerp(targetCamPos.current, 0.08);
  });

  return null;
};

interface HumanBody3DProps {
  organs: Organ[];
  selectedOrganId: string | null;
  selectedSystemId: string | null;
  onOrganSelect: (organ: Organ | null) => void;
  theme: "dark" | "light";
  cameraViewMode: "front" | "back";
  resetTrigger: number;
}

export const HumanBody3D: React.FC<HumanBody3DProps> = ({
  organs,
  selectedOrganId,
  selectedSystemId,
  onOrganSelect,
  theme,
  cameraViewMode,
  resetTrigger,
}) => {
  const orbitControlsRef = useRef<any>(null);

  // Trigger camera/controls reset externally when reset button clicked
  useEffect(() => {
    if (orbitControlsRef.current) {
      orbitControlsRef.current.reset();
    }
  }, [resetTrigger]);

  const selectedOrgan = organs.find((o) => o.id === selectedOrganId) || null;

  return (
    <div className="w-full h-full relative">
      {/* 3D R3F Canvas */}
      <Canvas
        camera={{ position: [0, 0.4, 6.5], fov: 45 }}
        gl={{ antialias: true }}
        onPointerDown={(e) => {
          // If clicked the background canvas, deselect current organ
          if (e.target === e.currentTarget) {
            onOrganSelect(null);
          }
        }}
      >
        {/* Lights */}
        <ambientLight intensity={theme === "dark" ? 0.35 : 0.8} />
        
        {/* Futuristic glowing spot lights */}
        <pointLight
          position={[0, 4, 3]}
          intensity={theme === "dark" ? 1.5 : 1.0}
          color={theme === "dark" ? "#14b8a6" : "#2563eb"}
        />
        <pointLight
          position={[0, -3, -3]}
          intensity={theme === "dark" ? 0.8 : 0.5}
          color={theme === "dark" ? "#a855f7" : "#4f46e5"}
        />
        
        {/* Subtle background star field */}
        {theme === "dark" && (
          <Stars radius={100} depth={50} count={300} factor={4} saturation={0.5} fade speed={1.5} />
        )}

        {/* Ambient scanner drift particles */}
        <LaboratoryParticles />

        {/* Human Silhouette Mesh */}
        <HolographicMannequin theme={theme} />

        {/* Individual clickable organ components */}
        {organs.map((organ) => {
          const isSelected = selectedOrganId === organ.id;
          
          // Determine if this organ is dimmed:
          // It's dimmed if a system is selected and the organ doesn't belong to it.
          const isDimmed = selectedSystemId !== null && 
            organ.system.toLowerCase() !== `${selectedSystemId} system`;

          return (
            <OrganMesh
              key={organ.id}
              organ={organ}
              isSelected={isSelected}
              isDimmed={isDimmed}
              onSelect={onOrganSelect}
              theme={theme}
            />
          );
        })}

        {/* Handles interpolation animation of the camera viewport */}
        <CameraController
          selectedOrgan={selectedOrgan}
          overviewCameraMode={cameraViewMode}
        />

        {/* Orbit Camera Mouse drag controls */}
        <OrbitControls
          ref={orbitControlsRef}
          enableDamping
          dampingFactor={0.05}
          minDistance={1.8}
          maxDistance={12}
          target={[0, 0.4, 0]}
        />
      </Canvas>

      {/* Cybernetic telemetry HUD overlay */}
      <div className={`absolute bottom-3 left-4 pointer-events-none font-mono text-[9px] tracking-wider hidden sm:block ${
        theme === "dark" ? "text-teal-400/50" : "text-slate-500"
      }`}>
        <p>CAM_SYS: ORBITAL_ACTIVE</p>
        <p>MATRIX_REFL: ON</p>
        <p>GL_SHADERS: WEBGL2_MAPPED</p>
      </div>
    </div>
  );
};
