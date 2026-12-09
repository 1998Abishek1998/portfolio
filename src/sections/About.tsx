import Chips from "../components/Chips";
import { aiSkills, skillGroups } from "../content/skills";

const About = () => {
  return (
    <section className="section" id="about">
      <h2 className="head-text gradient-text inline-block">About</h2>

      <div className="card mt-5 flex flex-col gap-3 text-gray-300">
        <p>
          I design, build and scale all kinds of applications end to end, from web apps to backend
          services, with TypeScript/Node.js, Go, Python, React and event-driven microservices. My
          main focus is logistics, transportation and fintech platforms.
          <br />
          <br />I have built data-replication pipelines, digital wallet integrations and AWS
          infrastructure. I own systems from architecture through production support, mentor
          developers and lead code reviews. I also build agentic AI workflows and put AI models to
          work on real documents.
        </p>
      </div>

      <div className="py-16">
        <h3 className="font-poppins text-xl font-semibold sm:text-3xl">My Skills</h3>
        <div className="mt-10 grid md:grid-cols-2 gap-10">
          {skillGroups.map((group) => (
            <div key={group.title} className="card">
              <h4 className="text-xl font-bold text-blue-300">{group.title}</h4>
              <p className="mt-2 mb-4 text-gray-300">{group.shipped}</p>
              <ul className="mb-4 flex flex-wrap gap-3 list-none empty:hidden">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-2 rounded-lg border border-slate-600 p-2 pr-3 text-white-100"
                  >
                    <span className="rounded bg-white p-1">
                      <img
                        src={skill.imageUrl}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        width="24"
                        height="24"
                        className="w-6 h-6 object-contain"
                      />
                    </span>
                    {skill.name}
                  </li>
                ))}
              </ul>
              {group.more.length > 0 && <Chips items={group.more} />}
            </div>
          ))}
        </div>

        <h4 className="mt-12 text-xl font-bold text-blue-300">{aiSkills.title}</h4>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          {aiSkills.topics.map((topic) => (
            <div key={topic.name} className="rounded-xl bg-[#1d1836] p-6">
              <h5 className="text-lg font-bold text-white">{topic.name}</h5>
              <p className="mb-4 mt-2 text-gray-300">{topic.info}</p>
              <Chips items={topic.tools} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
