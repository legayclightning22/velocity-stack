'use client';

import { Environment, Lightformer } from '@react-three/drei';

export function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.28} color="#d6dbe5" />
      <directionalLight position={[4, 6, 5]} intensity={1.7} color="#f5f2ed" />
      {/* Racing Red rim from back-left */}
      <spotLight
        position={[-5, 3.5, -4.5]}
        angle={0.7}
        penumbra={0.8}
        intensity={48}
        color="#E11D2E"
        distance={20}
      />
      {/* Brushed Titanium rim from back-right */}
      <spotLight
        position={[5, 4, -4]}
        angle={0.75}
        penumbra={0.85}
        intensity={36}
        color="#F3F4F6"
        distance={20}
      />
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#F3F4F6"
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.0}
          color="#E11D2E"
          position={[-5, 1, -3]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          color="#cbd5e1"
          position={[4, 0, 3]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={4}
        />
      </Environment>
      <fog attach="fog" args={['#060709', 7, 16]} />
    </>
  );
}
