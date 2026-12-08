import { motion, useReducedMotion, type Variants } from "framer-motion";
import { resumeUrl } from "../content/site";

const textVariants: Variants = {
  initial: { x: -500, opacity: 0 },
  animate: { x: 0, opacity: 1, transition: { duration: 1, staggerChildren: 0.1 } },
};

const sliderVariants: Variants = {
  initial: { x: 0 },
  animate: {
    x: "-220%",
    transition: { repeat: Infinity, repeatType: "mirror", duration: 15 },
  },
};

// Below lg the photo sits under the text, so it never covers the buttons.
const Hero = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-b from-[#0c0c1d] to-[#111132] lg:block lg:h-screen"
    >
      <div className="mx-auto w-full max-w-[1366px] px-4 pb-4 pt-[84px] lg:h-full lg:p-0 lg:pl-4">
        <motion.div
          className="flex flex-col items-center justify-center gap-5 text-center lg:h-full lg:w-1/2 lg:items-start lg:gap-10 lg:text-left"
          variants={textVariants}
          initial="initial"
          animate="animate"
        >
          <motion.h2
            variants={textVariants}
            className="text-2xl tracking-[6px] text-[#5d71e0] md:text-3xl md:tracking-[10px]"
          >
            Abishek Timsina
          </motion.h2>
          <motion.h1
            variants={textVariants}
            className="text-4xl !leading-normal md:text-[64px] lg:text-[clamp(56px,5.4vw,78px)]"
          >
            Senior <br /> Software Engineer
          </motion.h1>
          <motion.p variants={textVariants}>
            Full-stack engineer designing and building applications end to end, mainly in logistics,
            transportation and fintech. 4+ years shipping React, Node/Nest and AWS in production.
          </motion.p>
          <motion.div variants={textVariants} className="flex gap-3">
            <a href="#project" className="btn">
              View Work
            </a>
            <a href={resumeUrl} download className="btn">
              Download Résumé (PDF)
            </a>
          </motion.div>
          <motion.p
            variants={textVariants}
            className="rounded-full border border-green-400 px-3.5 py-1 text-sm text-green-300"
          >
            Open to roles – Remote / Kathmandu
          </motion.p>
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[30px] w-1/2 whitespace-nowrap text-[25vh] font-bold leading-normal text-white/[0.035]"
        variants={sliderVariants}
        initial="initial"
        animate={reducedMotion ? "initial" : "animate"}
      >
        Just JS
      </motion.div>

      <div className="pointer-events-none relative flex-[1_0_280px] lg:absolute lg:right-0 lg:top-0 lg:h-full">
        <img
          src="/abishek_profile.webp"
          alt="Abishek Timsina"
          width="432"
          height="577"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-contain lg:static"
        />
      </div>
    </section>
  );
};

export default Hero;
