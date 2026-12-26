import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

const FLAKE_COUNT = 520;
const AREA = 18;
const HEIGHT = 11;
const BASE_Y = 0.25;

function makeFlakes() {
  const positions = new Float32Array(FLAKE_COUNT * 3);
  const speeds = new Float32Array(FLAKE_COUNT);
  const drifts = new Float32Array(FLAKE_COUNT);
  const phases = new Float32Array(FLAKE_COUNT);
  const sizes = new Float32Array(FLAKE_COUNT);

  for (let i = 0; i < FLAKE_COUNT; i += 1) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * AREA;
    positions[i3 + 1] = BASE_Y + Math.random() * HEIGHT;
    positions[i3 + 2] = (Math.random() - 0.5) * AREA;
    speeds[i] = 0.35 + Math.random() * 0.75;
    drifts[i] = 0.12 + Math.random() * 0.35;
    phases[i] = Math.random() * Math.PI * 2;
    sizes[i] = 0.035 + Math.random() * 0.05;
  }

  return { positions, speeds, drifts, phases, sizes };
}

export default function ChristmasSnow({ enabled = false }) {
  const points = useRef();
  const data = useMemo(() => (enabled ? makeFlakes() : null), [enabled]);

  const geometry = useMemo(() => {
    if (!data) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(data.positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(data.sizes, 1));
    return geo;
  }, [data]);

  useEffect(() => () => geometry?.dispose(), [geometry]);

  useFrame((state, delta) => {
    if (!enabled || !points.current || !data) return;
    const positions = points.current.geometry.attributes.position.array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < FLAKE_COUNT; i += 1) {
      const i3 = i * 3;
      positions[i3 + 1] -= data.speeds[i] * delta;
      positions[i3] += Math.sin(t * 0.35 + data.phases[i]) * data.drifts[i] * delta;
      positions[i3 + 2] += Math.cos(t * 0.28 + data.phases[i]) * data.drifts[i] * delta * 0.7;

      const x = positions[i3];
      const z = positions[i3 + 2];
      const radius = Math.hypot(x, z);
      if (positions[i3 + 1] < BASE_Y || radius > 9.3) {
        positions[i3] = (Math.random() - 0.5) * AREA;
        positions[i3 + 1] = BASE_Y + HEIGHT * (0.7 + Math.random() * 0.3);
        positions[i3 + 2] = (Math.random() - 0.5) * AREA;
      }
    }

    points.current.geometry.attributes.position.needsUpdate = true;
    points.current.rotation.y = Math.sin(t * 0.03) * 0.02;
  });

  if (!enabled || !geometry) return null;

  return (
    <points ref={points} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        color="#f4fbff"
        size={0.065}
        transparent
        opacity={0.82}
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
