import Architecture from "../components/Architecture";
import Chips from "../components/Chips";
import { caseStudies } from "../content/work";

const CaseStudies = () => (
  <section className="section" id="project">
    <h2 className="head-text">Selected Work</h2>
    <p className="mt-5 text-gray-300">Systems I built for a production logistics platform.</p>

    <Architecture />

    <div className="mt-8 flex flex-col gap-8">
      {caseStudies.map((study) => (
        <article key={study.title} className="rounded-xl bg-[#1d1836] p-6 sm:p-8 text-white-100">
          <h3 className="text-2xl font-bold text-white">{study.title}</h3>
          <p className="mt-2">{study.problem}</p>

          <ol className="my-6 flex flex-col sm:flex-row gap-2 list-none" aria-label="Architecture">
            {study.flow.map((step, index) => (
              <li key={step} className="flex flex-col sm:flex-row sm:flex-1 items-center gap-2">
                {index > 0 && (
                  <span aria-hidden="true" className="rotate-90 sm:rotate-0">
                    →
                  </span>
                )}
                <span className="w-full rounded-lg border border-blue-300 px-3 py-3 text-center text-sm">
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <p>
            <strong>What I did:</strong> {study.work}
          </p>
          <p className="mt-2 mb-5">
            <strong>Result:</strong> {study.result}
          </p>
          <Chips items={study.tech} />
        </article>
      ))}
    </div>
  </section>
);

export default CaseStudies;
