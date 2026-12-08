import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";

const Earth = ({ onReady }: { onReady: () => void }) => {
  const earth = useGLTF("/planet/earth.glb");

  useEffect(() => onReady(), [onReady]);

  return <primitive object={earth.scene} scale={2.5} position-y={0} rotation-y={0} />;
};

const EarthCanvas = ({ inView, onReady }: { inView: boolean; onReady: () => void }) => {
  const reducedMotion = useReducedMotion();

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{
        fov: 38,
        near: 0.1,
        far: 300,
        position: [-4, 3, 6],
      }}
    >
      <Suspense fallback={null}>
        <OrbitControls
          autoRotate={inView && !reducedMotion}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth onReady={onReady} />

        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
