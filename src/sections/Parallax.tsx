import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const layer = "absolute inset-0 bg-cover bg-bottom";
const fitOnMobile = "max-md:bg-contain max-md:bg-no-repeat";

const Parallax = () => {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "500%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={ref}
      className="relative flex h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-[#111132] to-[#0c0c1d]"
    >
      <motion.h2
        style={reducedMotion ? {} : { y: yText }}
        className="text-center text-7xl leading-normal md:text-[100px]"
      >
        What I do
      </motion.h2>
      <div className={`${layer} ${fitOnMobile} z-[3] bg-[url('/mountains.webp')]`} />
      <motion.div
        style={reducedMotion ? {} : { y: yBg }}
        className={`${layer} ${fitOnMobile} z-[2] bg-[url('/planets.webp')]`}
      />
      <motion.div
        style={reducedMotion ? {} : { x: yBg }}
        className={`${layer} z-[1] bg-[url('/stars.webp')]`}
      />
    </section>
  );
};

export default Parallax;
