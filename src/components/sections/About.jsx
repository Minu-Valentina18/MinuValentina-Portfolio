import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const About = () => {
  const frontendSkills = ["React", "Next JS", "Javascript", "ES6&7", "HTML", "CSS", "TailwindCSS", "Jquery"];
  const toolsDevSkills = ["GIT", "SonarQube", "Jenkins", "REST API", "JEST", "Cypress"];
  const backendSkills = ["Node.js", "Python", "GraphQL", "Core Java", "SQL"];

  return (
    <section id='about' className='min-h-screen flex items-center justify-center py-20'>
      <RevealOnScroll>
        <div className='max-w-5xl mx-auto px-4'>
          <h2 className='text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center'>
            About Me
          </h2>

          <div className='glass rounded-xl p-6 md:p-8 border-white/10 border hover:-translate-y-1 transition-all'>
            <p className='text-gray-300 mb-6 text-center'>
              Passionate Frontend Developer with expertise in modern technologies and performance-driven design.
            </p>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6'>
              {[
                { title: "Frontend", skills: frontendSkills },
                { title: "Tools", skills: toolsDevSkills },
                { title: "Backend", skills: backendSkills }
              ].map((section, idx) => (
                <div key={idx} className='rounded-xl p-4 hover:-translate-y-1 transition-all'>
                  <h3 className='text-xl font-bold mb-3 text-blue-400'>{section.title}</h3>
                  <div className='flex flex-wrap gap-2'>
                    {section.skills.map((tech, index) => (
                      <span key={index} className='bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow transition'>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-8'>
            <div className='p-4 md:p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all'>
              <h3 className='text-xl font-bold mb-3'>🎓 Education</h3>
              <ul className='list-disc list-inside text-gray-300 space-y-2'>
                <li><strong>MCA</strong> - SASTRA UNIVERSITY, India</li>
                <li><strong>B.Sc Computer Science</strong> - MADURAI KAMARAJ UNIVERSITY, India</li>
              </ul>
            </div>

            <div className='p-4 md:p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all'>
              <h3 className='text-xl font-bold mb-3'>💼 Work Experience</h3>
              <div className='space-y-2'>
                <div>
                  <h4 className='font-semibold'>Lead Engineer at <strong>HCLTech</strong> (2025-Present)</h4>
                  <p>Developed scalable and modular front-end solutions.</p>
                </div>
                <div>
                  <h4 className='font-semibold'>Software Engineer at <strong>Tagit India</strong> (2024-2025)</h4>
                  <p>Developed corporate banking applications.</p>
                </div>
                <div>
                  <h4 className='font-semibold'>Product Engineer at <strong>TCS</strong> (2021-2024)</h4>
                  <p>Worked on global banking platforms.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default About;
