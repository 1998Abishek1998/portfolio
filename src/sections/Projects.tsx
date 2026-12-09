import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Chips from "../components/Chips";
import { projects } from "../content/work";

const ProjectCard = ({ project }: { project: (typeof projects)[number] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <article className="flex flex-col items-center gap-8 overflow-hidden px-4 py-6 md:flex-row md:gap-12 lg:min-h-[45vh]">
      <div ref={ref} className="w-full flex-1">
        <img
          src={project.img}
          alt={`${project.title} screenshot`}
          loading="lazy"
          decoding="async"
          width="1200"
          height="584"
        />
      </div>
      {/* The text only drifts on large screens. */}
      <motion.div
        style={reducedMotion ? {} : { y }}
        className="card flex flex-1 flex-col items-center gap-4 text-center max-lg:!transform-none lg:items-start lg:text-left [&_ul]:justify-center lg:[&_ul]:justify-start"
      >
        <h3 className="text-2xl lg:text-5xl">{project.title}</h3>
        <p className="text-neutral-400 lg:text-xl">{project.desc}</p>
        <Chips items={project.tech} />
        <div className="flex gap-3">
          {project.gitUrl && (
            <a href={project.gitUrl} target="_blank" rel="noopener noreferrer" className="btn">
              Code
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn">
              Demo
            </a>
          )}
        </div>
      </motion.div>
    </article>
  );
};

const Projects = () => (
  <section className="mx-auto max-w-7xl sm:p-16">
    <h2 className="head-text text-center">
      Side <span className="gradient-text">Projects</span>
    </h2>
    {projects.map((project) => (
      <ProjectCard key={project.id} project={project} />
    ))}
  </section>
);

export default Projects;
