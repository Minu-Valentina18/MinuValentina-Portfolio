import React, { useState } from "react";
import RevealOnScroll from "./RevealOnScroll";
import TiltCard from "../ui/TiltCard";

const TechnicalSkills = [
  "Technical Project Delivery",
  "Technical Leadership",
  "Technical Planning",
  "Web Development",
  "Front-End Development",
  "Frontend Development",
  "Product Engineering",
  "Software Development",
  "Software Industry",
  "Software Development Life Cycle (SDLC)",
  "JavaScript Libraries",
  "TypeScript",
  "User Stories",
  "Unit Testing",
  "Android Development",
  "iOS Development",
  "Mobile Applications",
  "Web Applications",
  "Web Application Security",
  "Artificial Intelligence (AI)",
  "Natural Language Processing (NLP)",
  "Retail Banking",
  "Banking",
  "Financial Services",
];

const toolsDevSkills = [
  "React.js",
  "Next.js",
  "JavaScript (ES6/ES7)",
  "TypeScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "jQuery",
  "REST APIs",
  "Git",
  "JIRA",
  "SonarQube",
  "Jenkins",
  "Jest",
  "Cypress",
  "Kanban",
];

const ProjectManagementSkills = [
  "Program Management",
  "Project Management",
  "Technical Project Leadership",
  "Technical Project Delivery",
  "Technical Leadership",
  "Technical Planning",
  "Agile Project Management",
  "Agile Methodologies",
  "Scrum",
  "Sprint Planning",
  "Product Ownership",
  "Product Management",
  "User Story Management",
  "Backlog Management",
  "Stakeholder Management",
  "Cross-functional Communication",
  "Cross-functional Team Leadership",
  "Global Cross-functional Team Leadership",
  "Risk Management",
  "Project Planning & Execution",
  "Software Development Life Cycle (SDLC)",
  "Project Coordination",
  "Resource Allocation",
  "Project Delivery Management",
];

const tabs = [
  { key: "pm", icon: "📊", title: "Project & Program Management Skills", short: "Project & Program Mgmt", skills: ProjectManagementSkills },
  { key: "tech", icon: "💻", title: "Technical Skills", short: "Technical", skills: TechnicalSkills },
  { key: "tools", icon: "🛠️", title: "Tools & Technologies", short: "Tools & Technologies", skills: toolsDevSkills },
];

const About = () => {
  const [activeKey, setActiveKey] = useState("pm");
  const active = tabs.find((t) => t.key === activeKey);

  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            About Me
          </h2>
          <p className="text-gray-300 mb-10 text-center font-semibold text-lg">
            End-to-End Project Leadership
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Left: education + certifications */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <TiltCard className="glass-card p-6">
                <h3 className="text-xl font-bold mb-4">🎓 Education</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="border-l-2 border-blue-500/50 pl-3">
                    <strong>MCA</strong> - SASTRA UNIVERSITY, India
                  </li>
                  <li className="border-l-2 border-blue-500/50 pl-3">
                    <strong>B.Sc Computer Science</strong> - MADURAI KAMARAJ UNIVERSITY, India
                  </li>
                </ul>
              </TiltCard>

              <TiltCard className="glass-card p-6">
                <h3 className="text-xl font-bold mb-4">🏅 Certifications</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="border-l-2 border-cyan-400/50 pl-3">
                    <strong>Project Management Professional-PMP (2026-Present)</strong>
                  </li>
                  <li className="border-l-2 border-cyan-400/50 pl-3">
                    <strong>Google Project Management Professional Certificate</strong>
                  </li>
                  <li className="border-l-2 border-cyan-400/50 pl-3">
                    <strong>Microsoft Certified: Azure AI Fundamentals (AI 900)</strong>
                  </li>
                </ul>
              </TiltCard>
            </div>

            {/* Right: interactive skills explorer */}
            <div className="lg:col-span-3 glass-card p-6">
              <div role="tablist" className="flex flex-wrap gap-2 mb-6">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    role="tab"
                    aria-selected={activeKey === t.key}
                    onClick={() => setActiveKey(t.key)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                      activeKey === t.key
                        ? "bg-blue-500 text-white border-blue-500 shadow-[0_6px_20px_-6px_rgba(59,130,246,0.8)]"
                        : "text-gray-300 border-white/10 hover:border-blue-500/50 hover:text-white"
                    }`}
                  >
                    <span>{t.icon}</span>
                    {t.short}
                    <span className={`text-xs px-1.5 rounded-full ${activeKey === t.key ? "bg-white/20" : "bg-white/10"}`}>
                      {t.skills.length}
                    </span>
                  </button>
                ))}
              </div>

              <h3 className="text-xl font-bold mb-4 text-blue-400">{active.title}</h3>
              <div key={activeKey} className="flex flex-wrap gap-2">
                {active.skills.map((tech, index) => (
                  <span
                    key={tech}
                    className="chip bg-blue-500/10 text-blue-400 py-1.5 px-3 rounded-full text-sm cursor-default"
                    style={{ animationDelay: `${index * 35}ms` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default About;