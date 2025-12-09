"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

export default function GlobalEnvironment() {
  return (
    <>
      {/* ⭐ Studio lighting cố định cho toàn bộ showroom */}
      <Environment>
        <Lightformer
          intensity={2}
          rotation={[0, Math.PI / 2, 0]}
          position={[5, 2, -5]}
          scale={[10, 10, 1]}
        />

        <Lightformer
          intensity={1.5}
          rotation={[0, -Math.PI / 2, 0]}
          position={[-5, 3, 5]}
          scale={[8, 8, 1]}
        />

        <Lightformer
          intensity={1}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, 5, 0]}
          scale={[10, 10, 1]}
        />
      </Environment>

      {/* ⭐ Bloom cố định cho toàn bộ xe */}
      <EffectComposer>
        <Bloom
          intensity={0.6}
          luminanceThreshold={0.35}
          luminanceSmoothing={0.7}
        />
      </EffectComposer>
    </>
  );
}
