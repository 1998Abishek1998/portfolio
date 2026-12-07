import Chips from "../components/Chips";
import { skillGroups } from "../constants";

const About = () => {
  return (
    <section className='max-container' id="about">
      <h1 className='head-text'>
        <span className='blue-gradient_text font-semibold drop-shadow'>
          About
        </span>
      </h1>

      <div className='mt-5 flex flex-col gap-3 text-gray-300'>
        <p>
          I design and scale logistics and fintech platforms end to end, with TypeScript/Node.js, Go, Python, React and event-driven microservices.
          <br />
          <br />
          I have built data-replication pipelines, digital wallet integrations and AWS infrastructure. I own systems from architecture through production support, mentor developers and lead code reviews.
        </p>
      </div>

      <div className='py-16'>
        <h2 className='subhead-text'>My Skills</h2>
        <div className='mt-10 grid md:grid-cols-2 gap-10'>
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className='text-xl font-bold text-blue-300'>{group.title}</h3>
              <p className='mt-2 mb-4 text-gray-300'>{group.shipped}</p>
              <ul className='mb-4 flex flex-wrap gap-3 list-none empty:hidden'>
                {group.skills.map((skill) => (
                  <li key={skill.name} className='flex items-center gap-2 rounded-lg border border-slate-600 p-2 pr-3 text-white-100'>
                    <span className='rounded bg-white p-1'>
                      <img
                        src={skill.imageUrl}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        width="24"
                        height="24"
                        className='w-6 h-6 object-contain'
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
      </div>
    </section>
  );
};

export default About;
