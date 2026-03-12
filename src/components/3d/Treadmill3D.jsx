import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Treadmill3D({ scrollProgress = 0 }) {
  const groupRef = useRef();
  const beltRef = useRef();
  const beltRef2 = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    // Slide in from right as scroll > 30%
    const slideIn = Math.min(1, Math.max(0, (scrollProgress - 0.3) / 0.35));
    groupRef.current.position.x = (1 - slideIn) * 12;

    // Subtle float
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.04 - 0.3;

    // Tilt for perspective
    groupRef.current.rotation.y = -0.4 + slideIn * 0.1;

    // Animate belt texture offset (simulate moving belt)
    if (beltRef.current) {
      beltRef.current.material.map.offset.y -= delta * 0.8 * slideIn;
    }
  });

  return (
    <group ref={groupRef} position={[12, -0.3, 0]} rotation={[0, -0.4, 0]}>
      {/* Main Frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 0.15, 0.9]} />
        <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Belt Surface */}
      <mesh ref={beltRef} position={[0, 0.09, 0]}>
        <boxGeometry args={[2.0, 0.02, 0.8]} />
        <meshStandardMaterial color="#222222" metalness={0.2} roughness={0.8} />
      </mesh>

      {/* Belt lane lines */}
      {[-0.25, 0, 0.25].map((z, i) => (
        <mesh key={i} position={[0, 0.11, z]}>
          <boxGeometry args={[2.0, 0.01, 0.02]} />
          <meshStandardMaterial color="#ef233c" metalness={0.5} roughness={0.3} />
        </mesh>
      ))}

      {/* Front roller cover */}
      <mesh position={[1.05, 0.09, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 0.82, 16]} />
        <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Rear roller cover */}
      <mesh position={[-1.05, 0.09, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 0.82, 16]} />
        <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Front legs */}
      <mesh position={[0.9, -0.45, 0.35]}>
        <boxGeometry args={[0.08, 0.9, 0.08]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.9, -0.45, -0.35]}>
        <boxGeometry args={[0.08, 0.9, 0.08]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Rear legs */}
      <mesh position={[-0.9, -0.45, 0.35]}>
        <boxGeometry args={[0.08, 0.9, 0.08]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[-0.9, -0.45, -0.35]}>
        <boxGeometry args={[0.08, 0.9, 0.08]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Front cross-bar */}
      <mesh position={[0.9, -0.45, 0]}>
        <boxGeometry args={[0.06, 0.06, 0.76]} />
        <meshStandardMaterial color="#222222" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Rear cross-bar */}
      <mesh position={[-0.9, -0.45, 0]}>
        <boxGeometry args={[0.06, 0.06, 0.76]} />
        <meshStandardMaterial color="#222222" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Console / Monitor */}
      <mesh position={[0.9, 0.9, 0]} rotation={[0.4, 0, 0]}>
        <boxGeometry args={[0.7, 0.45, 0.06]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Screen glow */}
      <mesh position={[0.9, 0.9, 0.04]} rotation={[0.4, 0, 0]}>
        <boxGeometry args={[0.55, 0.32, 0.01]} />
        <meshStandardMaterial color="#ef233c" emissive="#ef233c" emissiveIntensity={0.8} roughness={1} />
      </mesh>

      {/* Handlebars */}
      <mesh position={[0.9, 0.35, 0.38]} rotation={[0, 0, 0.3]}>
        <cylinderGeometry args={[0.025, 0.025, 1.1, 8]} />
        <meshStandardMaterial color="#444444" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.9, 0.35, -0.38]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.025, 0.025, 1.1, 8]} />
        <meshStandardMaterial color="#444444" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}
