import { motion, useReducedMotion } from "framer-motion";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { education, experiences } from "../content/experience";

const Experience = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section id="work" className="mx-auto max-w-7xl px-6 pb-10 pt-20 sm:px-16 sm:pb-16">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", duration: 1.25 }}
        className="text-center"
      >
        <p className="text-sm uppercase tracking-wider text-secondary sm:text-lg">
          Where I&apos;ve worked
        </p>
        <h2 className="text-3xl font-black text-white sm:text-[50px] sm:leading-normal md:text-6xl md:leading-normal">
          Work Experience.
        </h2>
      </motion.div>

      <div className="mt-20">
        <VerticalTimeline animate={!reducedMotion}>
          {experiences.map((job) => (
            <VerticalTimelineElement
              key={`${job.company}-${job.title}`}
              contentStyle={{ background: "#1d1836", color: "#fff" }}
              contentArrowStyle={{ borderRight: "7px solid #232631" }}
              date={job.date}
              iconStyle={{ background: job.iconBg }}
              icon={
                <div className="flex h-full w-full items-center justify-center">
                  <img
                    src={job.icon}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width="36"
                    height="36"
                    className="h-3/5 w-3/5 object-contain"
                  />
                </div>
              }
            >
              <h3 className="text-2xl font-bold text-white">{job.title}</h3>
              <p className="!m-0 !text-base !font-semibold text-secondary">{job.company}</p>
              <ul className="ml-5 mt-5 list-disc space-y-2">
                {job.points.map((point) => (
                  <li key={point} className="pl-1 text-sm tracking-wider text-white-100">
                    {point}
                  </li>
                ))}
              </ul>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
        <p className="text-center text-white-100">
          <strong>Education:</strong> {education}
        </p>
      </div>
    </section>
  );
};

export default Experience;
