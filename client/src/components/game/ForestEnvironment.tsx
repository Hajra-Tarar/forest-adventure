import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useForestGame } from "../../lib/stores/useForestGame";

function Tree({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  const trunkRef = useRef<THREE.Mesh>(null);
  const leavesRef = useRef<THREE.Mesh>(null);
  
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh ref={trunkRef} position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.3 * scale, 0.4 * scale, 2 * scale, 8]} />
        <meshLambertMaterial color="#8B4513" />
      </mesh>
      {/* Leaves */}
      <mesh ref={leavesRef} position={[0, 2.5 * scale, 0]} castShadow>
        <sphereGeometry args={[1.5 * scale, 12, 8]} />
        <meshLambertMaterial color="#228B22" />
      </mesh>
    </group>
  );
}

function Flower({ position, color }: { position: [number, number, number], color: string }) {
  const flowerRef = useRef<THREE.Mesh>(null);
  const showEffects = useForestGame(state => state.showEffects);
  
  useFrame(({ clock }) => {
    if (flowerRef.current && showEffects) {
      flowerRef.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 4) * 0.2);
    }
  });
  
  return (
    <mesh ref={flowerRef} position={position}>
      <sphereGeometry args={[0.1, 8, 6]} />
      <meshLambertMaterial color={color} />
    </mesh>
  );
}

function Firefly({ position }: { position: [number, number, number] }) {
  const fireflyRef = useRef<THREE.Mesh>(null);
  const showEffects = useForestGame(state => state.showEffects);
  
  const randomOffset = useMemo(() => ({
    x: Math.random() * 0.5,
    y: Math.random() * 0.5,
    z: Math.random() * 0.5
  }), []);
  
  useFrame(({ clock }) => {
    if (fireflyRef.current) {
      const time = clock.elapsedTime;
      fireflyRef.current.position.x = position[0] + Math.sin(time + randomOffset.x) * 0.5;
      fireflyRef.current.position.y = position[1] + Math.sin(time * 0.7 + randomOffset.y) * 0.3 + 1;
      fireflyRef.current.position.z = position[2] + Math.cos(time * 0.5 + randomOffset.z) * 0.3;
      
      if (showEffects) {
        fireflyRef.current.visible = true;
        const glowIntensity = 1 + Math.sin(time * 8) * 0.5;
        (fireflyRef.current.material as THREE.MeshBasicMaterial).opacity = glowIntensity;
      } else {
        fireflyRef.current.visible = Math.random() > 0.8;
      }
    }
  });
  
  return (
    <mesh ref={fireflyRef}>
      <sphereGeometry args={[0.05, 6, 4]} />
      <meshBasicMaterial color="#FFD700" transparent opacity={0.8} />
      <pointLight intensity={0.2} color="#FFD700" />
    </mesh>
  );
}

export default function ForestEnvironment() {
  const grassTexture = useTexture("/textures/grass.png");
  
  // Pre-calculate tree positions
  const treePositions = useMemo(() => [
    [-10, 0, -8] as [number, number, number],
    [-6, 0, -10] as [number, number, number],
    [6, 0, -10] as [number, number, number],
    [10, 0, -8] as [number, number, number],
    [-12, 0, 0] as [number, number, number],
    [12, 0, 0] as [number, number, number],
    [-8, 0, 8] as [number, number, number],
    [8, 0, 8] as [number, number, number],
  ], []);
  
  // Pre-calculate flower positions
  const flowerPositions = useMemo(() => [
    [-3, 0.1, -1] as [number, number, number],
    [3, 0.1, -1] as [number, number, number],
    [-5, 0.1, 2] as [number, number, number],
    [5, 0.1, 2] as [number, number, number],
    [-2, 0.1, 4] as [number, number, number],
    [2, 0.1, 4] as [number, number, number],
  ], []);
  
  // Pre-calculate firefly positions
  const fireflyPositions = useMemo(() => [
    [-4, 2, -3] as [number, number, number],
    [4, 2, -3] as [number, number, number],
    [-6, 3, 1] as [number, number, number],
    [6, 3, 1] as [number, number, number],
    [0, 2.5, -5] as [number, number, number],
  ], []);
  
  const flowerColors = useMemo(() => [
    "#FF69B4", "#FF1493", "#FFB6C1", "#FFA07A", "#FF6347", "#FF4500"
  ], []);

  return (
    <>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshLambertMaterial map={grassTexture} />
      </mesh>
      
      {/* Trees */}
      {treePositions.map((position, index) => (
        <Tree key={`tree-${index}`} position={position} scale={0.8 + Math.random() * 0.4} />
      ))}
      
      {/* Flowers */}
      {flowerPositions.map((position, index) => (
        <Flower 
          key={`flower-${index}`} 
          position={position} 
          color={flowerColors[index % flowerColors.length]} 
        />
      ))}
      
      {/* Fireflies */}
      {fireflyPositions.map((position, index) => (
        <Firefly key={`firefly-${index}`} position={position} />
      ))}
      
      {/* Pond for Frog */}
      <mesh position={[0, 0.05, -6]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2, 16]} />
        <meshLambertMaterial color="#4682B4" transparent opacity={0.8} />
      </mesh>
    </>
  );
}
