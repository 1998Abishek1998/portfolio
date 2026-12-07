import "./hero.scss";
import { motion, useReducedMotion } from "framer-motion";
import { resumeUrl } from "../../constants";

const textVariants = {
  initial: {
    x: -500,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 1,
      staggerChildren: 0.1,
    },
  },
  scrollButton: {
    opacity: 0,
    y: 10,
    transition: {
      duration: 2,
      repeat: Infinity,
    },
  },
};
const sliderVariants = {
  initial: {
    x: 0,
  },
  animate: {
    x: "-220%",
    transition: {
      repeat: Infinity,
      repeatType: "mirror",
      duration: 15,
    },
  },
};

const Hero = () => {
  const reducedMotion = useReducedMotion();

  return (
    <div className="hero">
      <div className="wrapper">
        <motion.div
          className="textContainer"
          variants={textVariants}
          initial="initial"
          animate="animate"
        >
          <motion.h2 variants={textVariants}>Abishek Timsina
          </motion.h2>
          <motion.h1 variants={textVariants}>
            Senior <br /> Software Engineer
          </motion.h1>
          <motion.div variants={textVariants}>
            Full-stack engineer building logistics &amp; payment systems at scale. 4+ years shipping React, Node/Nest and AWS in production.
          </motion.div>
          <motion.div variants={textVariants} className="heroActions">
            <a href="#project" className="btn">View Work</a>
            <a href={resumeUrl} download className="btn">Download Résumé (PDF)</a>
          </motion.div>
          <motion.p variants={textVariants} className="availability">
            Open to roles – Remote / Kathmandu
          </motion.p>
        </motion.div>
      </div>
      <motion.div
        className="slidingTextContainer"
        variants={sliderVariants}
        initial="initial"
        animate={reducedMotion ? "initial" : "animate"}
      >
        Just JS
      </motion.div>
      <div className="imageContainer">
        <img src="/abishek_profile.webp" alt="Abishek Timsina" width="432" height="577" fetchPriority="high" />
      </div>
    </div>
  );
};

export default Hero;
