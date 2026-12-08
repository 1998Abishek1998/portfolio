import { education } from "../content/experience";

const Education = () => (
  <section id="education" className="mx-auto max-w-7xl px-8 pt-20 sm:px-16">
    <h2 className="head-text">Education</h2>
    <div className="mt-8 flex flex-col gap-4">
      {education.map((item) => (
        <article key={item.school} className="rounded-xl bg-[#1d1836] p-6 text-white-100">
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-1">
            <h3 className="text-xl font-bold text-white">{item.title}</h3>
            <p className="text-secondary">{item.date}</p>
          </div>
          <p className="mt-1">{item.school}</p>
          <p className="mt-3">{item.subjects}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Education;
