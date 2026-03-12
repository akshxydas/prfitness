import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Stars, OrbitControls } from '@react-three/drei';
import Dumbbell3D from './Dumbbell3D';
import Treadmill3D from './Treadmill3D';
import Lighting from './Lighting';

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[0.1, 0.1, 0.1]} />
      <meshBasicMaterial color="transparent" />
    </mesh>
  );
}

export default function Scene3D({ scrollProgress = 0 }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.5, 5], fov: 50 }}
      style={{ background: 'transparent' }}
      gl={{ alpha: true, antialias: true }}
    >
      <Suspense fallback={<LoadingFallback />}>
        <Lighting />
        <Stars radius={80} depth={50} count={3000} factor={3} saturation={0} fade speed={0.5} />
        <Dumbbell3D scrollProgress={scrollProgress} />
        <Treadmill3D scrollProgress={scrollProgress} />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
