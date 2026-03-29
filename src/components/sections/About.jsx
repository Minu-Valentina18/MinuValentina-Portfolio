import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const About = () => {
  const TechnicalSkills = ["React", "Next JS", "Javascript", "ES6&7", "HTML", "CSS", "TailwindCSS", "Jquery"];
  const toolsDevSkills = ["JIRA", "Kanban", "GIT", "SonarQube", "Jenkins", "REST API", "JEST", "Cypress"];
  const ProjectManagementSkills = ["Sprint Planning", "Backlog Management", "Agile Delivery", "Stakeholder Coordination", "Risk Management"];

  return (
    <section id='about' className='min-h-screen flex items-center justify-center py-20'>
      <RevealOnScroll>
        <div className='max-w-5xl mx-auto px-4'>
          <h2 className='text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center'>
            About Me
          </h2>

          <div className='glass rounded-xl p-6 md:p-8 border-white/10 border hover:-translate-y-1 transition-all'>
            <p className='text-gray-300 mb-6 text-center font-semibold text-lg'>
              End-to-End Project Leadership
            </p>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              {[
                { title: "Technical Skills", skills: TechnicalSkills },
                { title: "Tools", skills: toolsDevSkills },
                { title: "Project Management Skills", skills: ProjectManagementSkills }
              ].map((section, idx) => (
                <div key={idx} className='rounded-xl p-6 hover:-translate-y-1 transition-all border border-white/5'>
                  <h3 className='text-xl font-bold mb-4 text-blue-400 text-center md:text-left'>{section.title}</h3>
                  <div className='flex flex-wrap gap-2 justify-center md:justify-start'>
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

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-8'>
            <div className='p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all'>
              <h3 className='text-xl font-bold mb-4'>🎓 Education</h3>
              <ul className='list-disc list-inside text-gray-300 space-y-2'>
                <li><strong>MCA</strong> - SASTRA UNIVERSITY, India</li>
                <li><strong>B.Sc Computer Science</strong> - MADURAI KAMARAJ UNIVERSITY, India</li>
              <h3 className='text-xl font-bold mb-4'>🏅Certifications</h3>
 
                <li><strong>Google Project Management Professional Certificate</strong></li>
                <li><strong>Microsoft Certified: Azure AI Fundamentals (AI 900)</strong></li>


              </ul>
            </div>

            <div className='p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all'>
              <h3 className='text-xl font-bold mb-4'>💼 Work Experience</h3>
              <div className='space-y-4'>
                <div>
                  <h4 className='font-semibold'>Lead Engineer at <strong>HCLTech</strong> (2025-Present)</h4>
                  <p className='text-gray-300'>Led project management activities and developed scalable, modular front-end solutions.</p>
                </div>
                <div>
                  <h4 className='font-semibold'>Software Engineer at <strong>Tagit India</strong> (2024-2025)</h4>
                  <p className='text-gray-300'>Managed project planning and coordination, delivering corporate banking applications for Axis Bank Corporate through sprint-based Scrum execution.</p>
                </div>
                <div>
                  <h4 className='font-semibold'>Product Engineer at <strong>TCS</strong> (2021-2024)</h4>
                  <p className='text-gray-300'>Managed product initiatives by defining sprint-wise user stories and delivering features for global banking and financial services platforms at TCS BaNCS.</p>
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
