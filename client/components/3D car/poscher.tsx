"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { useEffect, useRef, useState } from "react";

function LamboModel({ scrollRotate }: { scrollRotate: number }) {
  const { scene } = useGLTF("/model/porsche.glb");
  const ref = useRef<THREE.Object3D>(null);

  useFrame(() => {
    if (ref.current) ref.current.rotation.y += scrollRotate;
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={1.5}
      position={[0, -0.4, 0]}
    />
  );
}

export default function Lambo3D() {
  const [scrollRotate, setScrollRotate] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollRotate(window.scrollY * 0.000005); // xoay siêu nhẹ
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="w-full h-[400px] md:h-[500px]">
      <Canvas camera={{ position: [5, 3, 5], fov: 45 }}>

        {/* ⭐ Studio light FIX chói */}
        <Environment>
          <Lightformer
            intensity={2}            // giảm mạnh
            rotation={[0, Math.PI / 2, 0]}
            position={[5, 2, -5]}
            scale={[10, 10, 1]}
          />

          <Lightformer
            intensity={1.5}          // giảm
            rotation={[0, -Math.PI / 2, 0]}
            position={[-5, 3, 5]}
            scale={[8, 8, 1]}
          />

          <Lightformer
            intensity={1}            // ánh sáng trần dịu
            rotation={[Math.PI / 2, 0, 0]}
            position={[0, 5, 0]}
            scale={[10, 10, 1]}
          />
        </Environment>

        <LamboModel scrollRotate={scrollRotate} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.15}   // xoay chậm hơn
          maxPolarAngle={Math.PI / 2.4}
          minPolarAngle={Math.PI / 3}
        />

        <EffectComposer>
          <Bloom
            intensity={0.6}          // ⭐ giảm bloom
            luminanceThreshold={0.35}
            luminanceSmoothing={0.7}
          />
        </EffectComposer>

      </Canvas>
    </div>
  );
}
