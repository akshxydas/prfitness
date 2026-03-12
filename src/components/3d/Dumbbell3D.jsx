import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Dumbbell3D({ scrollProgress = 0 }) {
  const groupRef = useRef();

  // Metallic silver material
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#aaaaaa',
        metalness: 0.95,
        roughness: 0.15,
        envMapIntensity: 1.5,
      }),
    []
  );

  const redMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ef233c',
        metalness: 0.8,
        roughness: 0.2,
        envMapIntensity: 1.0,
      }),
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    // Base rotation speed + scroll acceleration
    const speed = 0.3 + scrollProgress * 3.5;
    groupRef.current.rotation.y = t * speed;

    // Subtle float
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.08;

    // Slide off screen as scroll progresses
    const slideOut = Math.max(0, (scrollProgress - 0.25) / 0.25);
    groupRef.current.position.x = -slideOut * 8;

    // Fade out
    groupRef.current.scale.setScalar(1 - slideOut * 0.3);
  });

  return (
    <group ref={groupRef}>
      {/* Bar */}
      <mesh material={material}>
        <cylinderGeometry args={[0.06, 0.06, 2.8, 16]} />
        <primitive object={material} attach="material" />
      </mesh>

      {/* Left Collar */}
      <mesh position={[-1.0, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={redMaterial}>
        <cylinderGeometry args={[0.12, 0.12, 0.18, 16]} />
      </mesh>
      {/* Right Collar */}
      <mesh position={[1.0, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={redMaterial}>
        <cylinderGeometry args={[0.12, 0.12, 0.18, 16]} />
      </mesh>

      {/* Left Plate 1 */}
      <mesh position={[-1.15, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={material}>
        <cylinderGeometry args={[0.45, 0.45, 0.12, 32]} />
      </mesh>
      {/* Left Plate 2 */}
      <mesh position={[-1.32, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={material}>
        <cylinderGeometry args={[0.38, 0.38, 0.12, 32]} />
      </mesh>
      {/* Left End Cap */}
      <mesh position={[-1.45, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={redMaterial}>
        <cylinderGeometry args={[0.1, 0.08, 0.1, 16]} />
      </mesh>

      {/* Right Plate 1 */}
      <mesh position={[1.15, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={material}>
        <cylinderGeometry args={[0.45, 0.45, 0.12, 32]} />
      </mesh>
      {/* Right Plate 2 */}
      <mesh position={[1.32, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={material}>
        <cylinderGeometry args={[0.38, 0.38, 0.12, 32]} />
      </mesh>
      {/* Right End Cap */}
      <mesh position={[1.45, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={redMaterial}>
        <cylinderGeometry args={[0.1, 0.08, 0.1, 16]} />
      </mesh>

      {/* Knurling (center grip texture simulation) */}
      {[...Array(8)].map((_, i) => (
        <mesh key={i} position={[(i - 3.5) * 0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.07, 0.012, 8, 16]} />
          <meshStandardMaterial color="#666" metalness={0.9} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}
