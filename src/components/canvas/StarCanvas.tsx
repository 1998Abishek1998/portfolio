import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import type { Points as PointsImpl } from "three";
import { useReducedMotion } from "framer-motion";
import * as random from "maath/random";

const isMobile = window.innerWidth <= 700;
// Array length must be a multiple of 3 (x, y, z), otherwise maath produces NaN positions.
const STAR_COUNT = isMobile ? 200 : 500;

const Stars = () => {
  const ref = useRef<PointsImpl>(null);
  const [sphere] = useState(
    () => random.inSphere(new Float32Array(STAR_COUNT * 3), { radius: 1.2 }) as Float32Array,
  );

  useFrame((_state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="yellow"
          size={0.006}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

// The render loop uses requestAnimationFrame, so browsers already pause it in hidden tabs.
const StarsCanvas = () => {
  const reducedMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 z-[-1]" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        dpr={[1, 1.5]}
        frameloop={reducedMotion ? "demand" : "always"}
      >
        <Stars />
      </Canvas>
    </div>
  );
};

export default StarsCanvas;
