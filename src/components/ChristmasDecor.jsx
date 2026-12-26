import { useMemo } from 'react';
import * as THREE from 'three';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { CHRISTMAS_ACCENTS } from '../utils/seasonal';
import { FLOOR_Y } from '../data/world';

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

const FLOOR_BLANKETS = [
  { position: [5.8, FLOOR_Y + 0.012, 4.2], scale: [1.35, 0.9, 1], rotation: 0.2, opacity: 0.34 },
  { position: [6.6, FLOOR_Y + 0.012, -2.4], scale: [1.2, 0.75, 1], rotation: 1.1, opacity: 0.32 },
  { position: [3.4, FLOOR_Y + 0.012, -6.0], scale: [1.45, 0.85, 1], rotation: 2.1, opacity: 0.3 },
  { position: [-1.8, FLOOR_Y + 0.012, -6.5], scale: [1.25, 0.8, 1], rotation: 2.8, opacity: 0.32 },
  { position: [-5.8, FLOOR_Y + 0.012, -2.8], scale: [1.3, 0.85, 1], rotation: 0.6, opacity: 0.3 },
  { position: [-6.2, FLOOR_Y + 0.012, 2.6], scale: [1.15, 0.8, 1], rotation: 1.8, opacity: 0.33 },
  { position: [-3.2, FLOOR_Y + 0.012, 5.8], scale: [1.4, 0.9, 1], rotation: 0.9, opacity: 0.3 },
  { position: [1.6, FLOOR_Y + 0.012, 6.8], scale: [1.1, 0.72, 1], rotation: 0.3, opacity: 0.28 },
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

const RAIL_SNOW = [
  // Mezzanine inner railing/edge snow (top of mezzanine level)
  { position: [-6.85, 4.23, 1.3], scale: [0.55, 0.14, 0.18], rotation: [0, 0.15, 0] },
  { position: [-6.2, 4.23, 3.4], scale: [0.62, 0.14, 0.18], rotation: [0, 0.55, 0] },
  { position: [-4.7, 4.23, 5.1], scale: [0.6, 0.14, 0.18], rotation: [0, 0.9, 0] },
  { position: [-2.4, 4.23, 6.5], scale: [0.58, 0.14, 0.18], rotation: [0, 1.3, 0] },
  { position: [0.2, 4.23, 7.0], scale: [0.64, 0.14, 0.18], rotation: [0, 1.62, 0] },
  { position: [2.8, 4.23, 6.4], scale: [0.58, 0.14, 0.18], rotation: [0, 2.0, 0] },
  { position: [5.0, 4.23, 4.9], scale: [0.6, 0.14, 0.18], rotation: [0, 2.35, 0] },
  { position: [6.4, 4.23, 2.9], scale: [0.56, 0.14, 0.18], rotation: [0, 2.75, 0] },
  { position: [7.0, 4.23, 0.3], scale: [0.6, 0.14, 0.18], rotation: [0, 3.05, 0] },
  { position: [6.6, 4.23, -2.4], scale: [0.58, 0.14, 0.18], rotation: [0, -2.8, 0] },
  { position: [5.3, 4.23, -4.6], scale: [0.6, 0.14, 0.18], rotation: [0, -2.35, 0] },
  { position: [3.2, 4.23, -6.2], scale: [0.56, 0.14, 0.18], rotation: [0, -2.0, 0] },
  { position: [0.6, 4.23, -6.95], scale: [0.62, 0.14, 0.18], rotation: [0, -1.55, 0] },
  { position: [-2.0, 4.23, -6.65], scale: [0.58, 0.14, 0.18], rotation: [0, -1.2, 0] },
  { position: [-4.4, 4.23, -5.45], scale: [0.6, 0.14, 0.18], rotation: [0, -0.85, 0] },
  { position: [-6.0, 4.23, -3.6], scale: [0.56, 0.14, 0.18], rotation: [0, -0.5, 0] },
  { position: [-6.9, 4.23, -1.2], scale: [0.58, 0.14, 0.18], rotation: [0, -0.15, 0] },
  // Lower railing/shelf-top snow
  { position: [-8.0, 4.03, 1.8], scale: [0.5, 0.12, 0.16], rotation: [0, 0.2, 0] },
  { position: [-7.2, 4.03, 4.4], scale: [0.52, 0.12, 0.16], rotation: [0, 0.62, 0] },
  { position: [-5.2, 4.03, 6.6], scale: [0.5, 0.12, 0.16], rotation: [0, 1.0, 0] },
  { position: [-2.2, 4.03, 8.1], scale: [0.54, 0.12, 0.16], rotation: [0, 1.35, 0] },
  { position: [1.4, 4.03, 8.3], scale: [0.5, 0.12, 0.16], rotation: [0, 1.72, 0] },
  { position: [4.6, 4.03, 7.0], scale: [0.52, 0.12, 0.16], rotation: [0, 2.1, 0] },
  { position: [6.9, 4.03, 4.8], scale: [0.5, 0.12, 0.16], rotation: [0, 2.5, 0] },
  { position: [8.1, 4.03, 1.9], scale: [0.52, 0.12, 0.16], rotation: [0, 2.9, 0] },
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

function SnowCap({ position, scale = [1, 1, 1], rotation = [0, 0, 0], opacity = 0.9 }) {
  return (
    <mesh position={position} rotation={rotation} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={CHRISTMAS_ACCENTS.snow}
        roughness={0.92}
        metalness={0.01}
        transparent
        opacity={opacity}
        emissive="#eef7ff"
        emissiveIntensity={0.1}
      />
    </mesh>
  );
}

function Gift({ position, size = [0.28, 0.22, 0.28], color = CHRISTMAS_ACCENTS.red, ribbon = '#f2d27a', rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, size[1] / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.12} />
      </mesh>
      <mesh position={[0, size[1] / 2, 0]}>
        <boxGeometry args={[size[0] * 1.02, size[1] * 1.02, size[2] * 0.18]} />
        <meshStandardMaterial color={ribbon} roughness={0.4} metalness={0.25} emissive={ribbon} emissiveIntensity={0.08} />
      </mesh>
      <mesh position={[0, size[1] / 2, 0]}>
        <boxGeometry args={[size[0] * 0.18, size[1] * 1.02, size[2] * 1.02]} />
        <meshStandardMaterial color={ribbon} roughness={0.4} metalness={0.25} emissive={ribbon} emissiveIntensity={0.08} />
      </mesh>
      <mesh position={[0, size[1] + 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.055, 0.016, 10, 18]} />
        <meshStandardMaterial color={ribbon} roughness={0.35} metalness={0.3} />
      </mesh>
      <mesh position={[0.05, size[1] + 0.03, 0]} rotation={[Math.PI / 2, 0, 0.55]}>
        <torusGeometry args={[0.045, 0.014, 10, 18]} />
        <meshStandardMaterial color={ribbon} roughness={0.35} metalness={0.3} />
      </mesh>
    </group>
  );
}

function ChristmasTree({ position = [0, FLOOR_Y, 0], rotation = [0, 0, 0], scale = 1 }) {
  const baubles = useMemo(() => {
    const colors = [CHRISTMAS_ACCENTS.red, CHRISTMAS_ACCENTS.gold, '#7fd8ff', '#ff9ad1', '#b7ff8a'];
    const points = [
      [0.62, 0.95, 0.2], [-0.55, 1.05, -0.28], [0.2, 1.35, 0.58], [-0.3, 1.5, -0.45],
      [0.48, 1.85, -0.15], [-0.42, 1.95, 0.25], [0.15, 2.25, 0.35], [-0.18, 2.4, -0.28],
      [0.28, 2.75, 0.08], [-0.12, 2.95, 0.18], [0.05, 3.2, -0.05],
    ];
    return points.map((p, i) => ({ position: [p[0] * scale, p[1] * scale, p[2] * scale], color: colors[i % colors.length] }));
  }, [scale]);

  return (
    <group position={position} rotation={rotation}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[0.28 * scale, 1.55 * scale, 0.28 * scale]} position={[0, 1.55 * scale, 0]} />
      </RigidBody>

      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.05 * scale, 30]} />
        <meshStandardMaterial color={CHRISTMAS_ACCENTS.snow} transparent opacity={0.42} roughness={1} metalness={0} depthWrite={false} />
      </mesh>

      <mesh position={[0, 0.32 * scale, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2 * scale, 0.28 * scale, 0.64 * scale, 16]} />
        <meshStandardMaterial color="#6a4528" roughness={0.95} metalness={0.02} />
      </mesh>

      {[
        { y: 0.95, r: 1.0, h: 1.1 },
        { y: 1.55, r: 0.82, h: 0.95 },
        { y: 2.1, r: 0.64, h: 0.82 },
        { y: 2.6, r: 0.46, h: 0.7 },
        { y: 3.02, r: 0.3, h: 0.58 },
      ].map((layer, index) => (
        <mesh key={index} position={[0, layer.y * scale, 0]} castShadow receiveShadow>
          <coneGeometry args={[layer.r * scale, layer.h * scale, 20]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? '#1f7a45' : '#2a9658'}
            roughness={0.9}
            metalness={0.03}
            emissive="#103f24"
            emissiveIntensity={0.08}
          />
        </mesh>
      ))}

      {[1.15, 1.75, 2.3, 2.8].map((y, i) => (
        <mesh key={`garland-${i}`} position={[0, y * scale, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[(0.72 - i * 0.14) * scale, 0.025 * scale, 10, 40]} />
          <meshStandardMaterial color={CHRISTMAS_ACCENTS.gold} emissive={CHRISTMAS_ACCENTS.gold} emissiveIntensity={0.35} roughness={0.35} metalness={0.5} />
        </mesh>
      ))}

      {baubles.map((b, i) => (
        <mesh key={`bauble-${i}`} position={b.position}>
          <sphereGeometry args={[0.055 * scale, 14, 14]} />
          <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={0.55} roughness={0.25} metalness={0.45} />
        </mesh>
      ))}

      <mesh position={[0, 3.45 * scale, 0]} rotation={[0, 0, Math.PI / 4]}>
        <octahedronGeometry args={[0.16 * scale, 0]} />
        <meshStandardMaterial color="#ffe38a" emissive="#ffd86a" emissiveIntensity={1.2} roughness={0.2} metalness={0.5} />
      </mesh>
      <mesh position={[0, 3.45 * scale, 0]} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <octahedronGeometry args={[0.12 * scale, 0]} />
        <meshStandardMaterial color="#fff2b8" emissive="#ffd86a" emissiveIntensity={1.0} roughness={0.2} metalness={0.5} />
      </mesh>
      <pointLight position={[0, 3.35 * scale, 0]} intensity={2.2} distance={5} decay={2} color="#ffe7a3" />
      <pointLight position={[0.4 * scale, 1.2 * scale, 0.6 * scale]} intensity={1.2} distance={4} decay={2} color="#ffb4b4" />
    </group>
  );
}

function Snowman({ position = [0, FLOOR_Y, 0], rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[0.42, 0.72, 0.42]} position={[0, 0.72, 0]} />
      </RigidBody>

      {/* Base */}
      <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshStandardMaterial color="#f3f9ff" roughness={0.95} metalness={0.02} />
      </mesh>
      {/* Middle */}
      <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.3, 24, 24]} />
        <meshStandardMaterial color="#f5faff" roughness={0.93} metalness={0.02} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.36, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color="#f7fbff" roughness={0.92} metalness={0.02} />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.07, 1.41, 0.19]}>
        <sphereGeometry args={[0.022, 12, 12]} />
        <meshStandardMaterial color="#1a1f28" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[0.07, 1.41, 0.19]}>
        <sphereGeometry args={[0.022, 12, 12]} />
        <meshStandardMaterial color="#1a1f28" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Nose */}
      <mesh position={[0, 1.35, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.03, 0.16, 14]} />
        <meshStandardMaterial color="#ff8a3c" roughness={0.7} metalness={0.05} />
      </mesh>

      {/* Smile */}
      {[-0.06, -0.03, 0, 0.03, 0.06].map((x, i) => (
        <mesh key={`smile-${i}`} position={[x, 1.29 - Math.abs(x) * 0.18, 0.2]}>
          <sphereGeometry args={[0.012, 10, 10]} />
          <meshStandardMaterial color="#24303d" roughness={0.5} />
        </mesh>
      ))}

      {/* Buttons */}
      {[0.98, 0.86, 0.74].map((y, i) => (
        <mesh key={`btn-${i}`} position={[0, y, 0.28 - i * 0.015]}>
          <sphereGeometry args={[0.024, 10, 10]} />
          <meshStandardMaterial color="#2a3444" roughness={0.45} metalness={0.15} />
        </mesh>
      ))}

      {/* Scarf */}
      <mesh position={[0, 1.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.17, 0.055, 14, 28]} />
        <meshStandardMaterial color={CHRISTMAS_ACCENTS.red} roughness={0.85} />
      </mesh>
      <mesh position={[0.1, 1.06, 0.1]} rotation={[0.15, 0.25, 0.18]}>
        <boxGeometry args={[0.1, 0.26, 0.04]} />
        <meshStandardMaterial color={CHRISTMAS_ACCENTS.red} roughness={0.85} />
      </mesh>
      <mesh position={[0.15, 0.98, 0.13]} rotation={[0.15, 0.25, 0.18]}>
        <boxGeometry args={[0.1, 0.06, 0.045]} />
        <meshStandardMaterial color="#f2c46d" roughness={0.7} />
      </mesh>

      {/* Hat */}
      <mesh position={[0, 1.56, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.04, 20]} />
        <meshStandardMaterial color="#1e2633" roughness={0.7} metalness={0.15} />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <cylinderGeometry args={[0.11, 0.13, 0.28, 20]} />
        <meshStandardMaterial color="#1b2230" roughness={0.7} metalness={0.15} />
      </mesh>
      <mesh position={[0, 1.62, 0]}>
        <cylinderGeometry args={[0.135, 0.135, 0.05, 20]} />
        <meshStandardMaterial color={CHRISTMAS_ACCENTS.green} roughness={0.75} />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.38, 0.98, 0]} rotation={[0, 0, 0.75]}>
        <cylinderGeometry args={[0.018, 0.024, 0.55, 10]} />
        <meshStandardMaterial color="#6b4a2f" roughness={0.95} />
      </mesh>
      <mesh position={[0.38, 0.98, 0]} rotation={[0, 0, -0.75]}>
        <cylinderGeometry args={[0.018, 0.024, 0.55, 10]} />
        <meshStandardMaterial color="#6b4a2f" roughness={0.95} />
      </mesh>
      {/* Twig fingers */}
      <mesh position={[-0.58, 1.13, 0.03]} rotation={[0.2, 0, 1.2]}>
        <cylinderGeometry args={[0.008, 0.012, 0.12, 8]} />
        <meshStandardMaterial color="#6b4a2f" roughness={0.95} />
      </mesh>
      <mesh position={[0.58, 1.13, 0.03]} rotation={[0.2, 0, -1.2]}>
        <cylinderGeometry args={[0.008, 0.012, 0.12, 8]} />
        <meshStandardMaterial color="#6b4a2f" roughness={0.95} />
      </mesh>

      {/* Snow base mound */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.72, 0.62, 1]}>
        <circleGeometry args={[1, 28]} />
        <meshStandardMaterial
          color={CHRISTMAS_ACCENTS.snow}
          transparent
          opacity={0.55}
          roughness={1}
          metalness={0}
          depthWrite={false}
        />
      </mesh>
    </group>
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

      {FLOOR_BLANKETS.map((patch, index) => (
        <SnowPatch
          key={`floor-blanket-${index}`}
          position={patch.position}
          rotation={[-Math.PI / 2, patch.rotation, 0]}
          scale={patch.scale}
          opacity={patch.opacity}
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

      {RAIL_SNOW.map((rail, index) => (
        <SnowCap
          key={`rail-snow-${index}`}
          position={rail.position}
          rotation={rail.rotation}
          scale={rail.scale}
          opacity={0.86}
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

      <Snowman position={[5.1, FLOOR_Y, 1.8]} rotation={[0, Math.PI / 2, 0]} />

      {/* Between central moving hologram/globe (center) and the 3 entrance focus tables (radius ~5.85) */}
      <ChristmasTree position={[3.4, FLOOR_Y, -0.5]} rotation={[0, 0.6, 0]} scale={0.95} />
      <Gift position={[2.78, FLOOR_Y, 0.02]} size={[0.32, 0.24, 0.28]} color="#d94a4a" ribbon="#f2d27a" rotation={[0, 0.4, 0]} />
      <Gift position={[3.88, FLOOR_Y, 0.12]} size={[0.26, 0.2, 0.26]} color="#3f8f5b" ribbon="#f4f4f4" rotation={[0, -0.3, 0]} />
      <Gift position={[3.35, FLOOR_Y, 0.38]} size={[0.22, 0.16, 0.22]} color="#4f7fd8" ribbon="#ffd36a" rotation={[0, 0.15, 0]} />
      <Gift position={[4.05, FLOOR_Y, -0.72]} size={[0.3, 0.18, 0.24]} color="#c96aa8" ribbon="#f2e8cf" rotation={[0, -0.8, 0]} />
      <Gift position={[2.7, FLOOR_Y, -0.82]} size={[0.24, 0.14, 0.2]} color="#2f9e8f" ribbon="#ffd0d0" rotation={[0, 0.7, 0]} />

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
