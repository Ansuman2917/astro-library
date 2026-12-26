import { useMemo } from 'react';
import * as THREE from 'three';
import { CHRISTMAS_ACCENTS } from '../utils/seasonal';

const SHELF_PATCHES = [
  [-7.9, 1.04, 4.15],
  [-4.1, 1.04, 7.95],
  [0.1, 1.04, 8.9],
  [4.2, 1.04, 7.85],
  [7.95, 1.04, 4.05],
  [-7.95, 4.98, 4.05],
  [-4.0, 4.98, 8.0],
  [0.2, 4.98, 8.9],
  [4.1, 4.98, 7.9],
  [7.9, 4.98, 4.1],
];

const FLOOR_PATCHES = [
  [-2.5, 0.2, 5.9],
  [-0.8, 0.2, 6.7],
  [1.2, 0.2, 6.4],
  [3.1, 0.2, 5.4],
  [5.4, 0.2, 3.0],
  [6.1, 0.2, -1.2],
  [4.9, 0.2, -4.3],
  [2.4, 0.2, -5.8],
  [-0.6, 0.2, -6.2],
  [-3.2, 0.2, -5.2],
  [-5.2, 0.2, -3.2],
  [-6.1, 0.2, 0.2],
  [-5.4, 0.2, 3.1],
];

const STAIR_PATCHES = [
  [-1.05, 0.45, 4.0],
  [-1.55, 0.78, 3.9],
  [-2.05, 1.15, 3.82],
  [-2.62, 1.55, 3.86],
  [-3.22, 1.95, 3.95],
  [-3.78, 2.35, 4.1],
  [-4.3, 2.72, 4.38],
  [-4.75, 3.12, 4.72],
  [-5.18, 3.52, 5.1],
  [-5.55, 3.88, 5.55],
];

function SnowPatch({ position, scale = [1, 1, 1], rotation = [-Math.PI / 2, 0, 0], opacity = 0.82 }) {
  return (
    <mesh position={position} rotation={rotation} scale={scale}>
      <circleGeometry args={[1, 28]} />
      <meshStandardMaterial
        color={CHRISTMAS_ACCENTS.snow}
        roughness={0.95}
        metalness={0.02}
        transparent
        opacity={opacity}
        emissive="#dcefff"
        emissiveIntensity={0.08}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function ChristmasDecor({ enabled = false }) {
  const garland = useMemo(() => {
    const points = [];
    const count = 120;
    const radius = 6.8;
    const y = 4.24;
    for (let i = 0; i < count; i += 1) {
      const t = (i / (count - 1)) * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(t) * radius, y + Math.sin(t * 8) * 0.08, Math.sin(t) * radius));
    }
    return new THREE.CatmullRomCurve3(points, true);
  }, []);

  if (!enabled) return null;

  return (
    <group>
      {SHELF_PATCHES.map((position, index) => (
        <SnowPatch
          key={`shelf-snow-${index}`}
          position={position}
          rotation={[-Math.PI / 2, (index % 5) * 0.35, 0]}
          scale={[0.62 + (index % 3) * 0.14, 0.3 + (index % 2) * 0.08, 1]}
          opacity={0.72}
        />
      ))}

      {FLOOR_PATCHES.map((position, index) => (
        <SnowPatch
          key={`floor-snow-${index}`}
          position={position}
          rotation={[-Math.PI / 2, index * 0.41, 0]}
          scale={[0.42 + (index % 4) * 0.12, 0.2 + (index % 3) * 0.05, 1]}
          opacity={0.36 + (index % 3) * 0.06}
        />
      ))}

      {STAIR_PATCHES.map((position, index) => (
        <SnowPatch
          key={`stair-snow-${index}`}
          position={position}
          rotation={[-Math.PI / 2, -0.45 + index * 0.04, 0]}
          scale={[0.22, 0.11 + (index % 2) * 0.02, 1]}
          opacity={0.52}
        />
      ))}

      <mesh position={[7.45, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.7, 1.45, 48, 1, Math.PI * 0.65, Math.PI * 0.7]} />
        <meshStandardMaterial
          color={CHRISTMAS_ACCENTS.snow}
          transparent
          opacity={0.45}
          roughness={1}
          metalness={0}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[0, 4.24, 0]}>
        <tubeGeometry args={[garland, 220, 0.035, 8, true]} />
        <meshStandardMaterial
          color={CHRISTMAS_ACCENTS.green}
          emissive={CHRISTMAS_ACCENTS.green}
          emissiveIntensity={0.18}
          roughness={0.75}
          metalness={0.1}
        />
      </mesh>

      {Array.from({ length: 24 }, (_, index) => {
        const angle = (index / 24) * Math.PI * 2;
        const radius = 6.8;
        const y = 4.24 + Math.sin(angle * 8) * 0.08;
        const color = index % 2 === 0 ? CHRISTMAS_ACCENTS.red : CHRISTMAS_ACCENTS.gold;
        return (
          <mesh key={`ornament-${index}`} position={[Math.cos(angle) * radius, y - 0.08, Math.sin(angle) * radius]}>
            <sphereGeometry args={[0.06, 14, 14]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} roughness={0.35} metalness={0.35} />
          </mesh>
        );
      })}

      <pointLight position={[0, 5.2, 0]} intensity={5} distance={14} decay={2} color={CHRISTMAS_ACCENTS.red} />
      <pointLight position={[0, 7.2, 0]} intensity={3.5} distance={12} decay={2} color={CHRISTMAS_ACCENTS.green} />
    </group>
  );
}
