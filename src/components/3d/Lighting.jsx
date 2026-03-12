import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function Lighting() {
  const spotRef1 = useRef();
  const spotRef2 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (spotRef1.current) {
      spotRef1.current.position.x = Math.sin(t * 0.3) * 3;
    }
  });

  return (
    <>
      {/* Ambient — very dim */}
      <ambientLight intensity={0.15} color="#ffffff" />

      {/* Key light — warm white */}
      <spotLight
        ref={spotRef1}
        position={[4, 6, 4]}
        angle={0.3}
        penumbra={0.8}
        intensity={6}
        color="#ffffff"
        castShadow
      />

      {/* Fill light — cool blue */}
      <spotLight
        ref={spotRef2}
        position={[-4, 4, 2]}
        angle={0.4}
        penumbra={1}
        intensity={2}
        color="#aaccff"
      />

      {/* Rim light — neon red for drama */}
      <pointLight position={[0, -2, 3]} intensity={3} color="#ef233c" distance={8} decay={2} />

      {/* Bottom fill */}
      <pointLight position={[0, -4, 0]} intensity={0.8} color="#330011" />
    </>
  );
}
