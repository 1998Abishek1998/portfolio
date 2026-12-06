import { useRef } from "react";
import "./parallax.scss";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const Parallax = () => {
  const ref = useRef();
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "500%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      style={{
        height: '100vh',
        overflow: 'hidden'
      }}
    >
      <div
        className="parallax"
        ref={ref}
        style={{ background: "linear-gradient(180deg, #111132, #0c0c1d)" }}
      >
        <motion.h1 style={reducedMotion ? {} : { y: yText }}>
          What I do
        </motion.h1>
        <motion.div className="mountains"></motion.div>
        <motion.div
          className="planets"
          style={{
            y: reducedMotion ? 0 : yBg,
            backgroundImage: 'url("/planets.webp")',
          }}
        ></motion.div>
        <motion.div style={reducedMotion ? {} : { x: yBg }} className="stars"></motion.div>
      </div>
    </section >
  );
};

export default Parallax;
