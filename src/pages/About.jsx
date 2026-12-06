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
          With proficiency in popular frameworks like React, Vue, Nuxt and Next, I excel at architecting intuitive user interfaces and optimizing performance for seamless user interactions. Leveraging tools such as Webpack, Babel, and ESLint, I ensure code quality, maintainability, and compatibility across different environments.
          <br />
          <br />
          Additionally, my familiarity with Node.js enables me to develop full-stack applications, empowering me to seamlessly integrate front-end and back-end functionalities. Whether it's RESTful APIs, real-time communication with WebSocket, or serverless architectures with AWS Lambda, I thrive in creating cohesive solutions that deliver value to users.
        </p>
      </div>

      <div className='py-16'>
        <h2 className='subhead-text'>My Skills</h2>
        <div className='mt-10 grid md:grid-cols-2 gap-10'>
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className='text-xl font-bold text-blue-300'>{group.title}</h3>
              <p className='mt-2 text-gray-300'>{group.shipped}</p>
              <ul className='mt-4 flex flex-wrap gap-3 list-none'>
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
