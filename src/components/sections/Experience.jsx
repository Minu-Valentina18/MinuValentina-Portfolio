import React, { useState } from "react";
import RevealOnScroll from "./RevealOnScroll";

const experiences = [
  {
    role: "Program Manager",
    company: "Upfinzo Fintech Technologies EST",
    period: "2026 – Present",
    location: "Dubai, UAE",
    summary:
      "Overseeing multi-project delivery, strategic planning, resource allocation, and cross-functional team coordination across fintech and software development projects. Driving stakeholder management, project governance, risk mitigation, and process optimization to ensure quality execution and timely delivery.",
  },
  {
    role: "Lead Engineer",
    company: "HCLTech",
    period: "2025 – 2026",
    location: "Chennai, India",
    points: [
      "Led end-to-end delivery of frontend modernization initiatives, coordinating with architecture, backend, QA, DevOps, and cloud teams to ensure alignment and on-time delivery.",
      "Facilitated sprint planning, backlog discussions, risk identification, dependency tracking, and cross-team communication.",
      "Defined technical feasibility, API workflows, and integration requirements in collaboration with architects and product teams.",
      "Supported release planning, quality checks, and CI/CD pipeline improvements to enhance delivery efficiency.",
      "Acted as the primary point of contact for resolving blockers, clarifying requirements, and managing stakeholder expectations.",
      "Implemented shift-left testing practices using Cypress/Jest, improving overall delivery quality and reducing defects.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Tagit India",
    period: "2024 – 2025",
    location: "Chennai, India",
    points: [
      "Delivered enterprise banking modules using React, Redux, and responsive UI development for Axis Bank Corporate systems.",
      "Worked closely with product owners and backend teams to refine requirements, clarify user stories, and support acceptance criteria.",
      "Managed REST API integration, CI/CD processes (Jenkins, GitLab), and collaborated with QA & DevOps teams to ensure smooth releases.",
      "Developed cross-platform mobile apps (Android/iOS) with a focus on accessibility for visually impaired users.",
      "Supported sprint execution by identifying blockers, communicating risks, and coordinating across cross-functional teams.",
      "Optimized application performance, reusable UI components, and cross-browser compatibility.",
    ],
  },
  {
    role: "Product Engineer",
    company: "Tata Consultancy Services",
    period: "2021 – 2024",
    location: "Bengaluru, India",
    points: [
      "Delivered enterprise banking modules using React, Redux, and responsive UI development for Axis Bank Corporate systems.",
      "Worked closely with product owners and backend teams to refine requirements, clarify user stories, and support acceptance criteria.",
      "Managed REST API integration, CI/CD processes (Jenkins, GitLab), and collaborated with QA & DevOps teams to ensure smooth releases.",
      "Developed cross-platform mobile apps (Android/iOS) with a focus on accessibility for visually impaired users.",
      "Supported sprint execution by identifying blockers, communicating risks, and coordinating across cross-functional teams.",
      "Optimized application performance, reusable UI components, and cross-browser compatibility.",
    ],
  },
];

const Experience = () => {
  const [active, setActive] = useState(0);
  const journey = experiences.map((e, i) => ({ ...e, i })).reverse();

  return (
    <section id="experience" className="min-h-screen flex items-center justify-center py-20">
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            💼 Work Experience
          </h2>

          {/* Career journey: click to jump to a role */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {journey.map((e, idx) => (
              <React.Fragment key={e.i}>
                <button
                  onClick={() => setActive(e.i)}
                  className={`px-4 py-2 rounded-full text-sm border transition-all ${
                    active === e.i
                      ? "bg-blue-500 text-white border-blue-500 shadow-[0_6px_20px_-6px_rgba(59,130,246,0.8)]"
                      : "text-gray-300 border-white/10 hover:border-blue-500/50 hover:text-white"
                  }`}
                >
                  {e.role}
                </button>
                {idx < journey.length - 1 && <span className="text-blue-500/60">→</span>}
              </React.Fragment>
            ))}
          </div>

          {/* Timeline */}
          <div className="relative pl-8 md:pl-12">
            <div className="absolute left-[11px] md:left-[19px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-blue-500/10" />

            <div className="space-y-8">
              {experiences.map((exp, i) => {
                const isActive = active === i;
                return (
                  <div key={exp.company + exp.role} className="relative">
                    <span
                      className={`absolute -left-8 md:-left-12 top-6 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-blue-500 border-cyan-300 scale-110 shadow-[0_0_18px_#3b82f6]"
                          : "bg-[#05070d] border-blue-500/50"
                      } ${i === 0 ? "pulse-dot" : ""}`}
                    >
                      <span className={`w-2 h-2 rounded-full ${isActive ? "bg-white" : "bg-blue-500/60"}`} />
                    </span>

                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setActive(i)}
                      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActive(i)}
                      aria-expanded={isActive}
                      className={`w-full text-left cursor-pointer glass-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 ${
                        isActive ? "border-blue-500/60 bg-blue-500/[0.07] shadow-[0_10px_40px_-12px_rgba(59,130,246,0.45)]" : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-xl font-bold">
                            {exp.role} <span className="text-gray-500 font-normal">|</span>{" "}
                            <span className="text-blue-400">{exp.company}</span>
                          </h3>
                          <p className="text-sm text-gray-400 mt-1">
                            {exp.period} | {exp.location}
                          </p>
                        </div>
                        {i === 0 && (
                          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/30">
                            Current
                          </span>
                        )}
                      </div>

                      <div
                        className={`grid transition-all duration-500 ease-in-out ${
                          isActive ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0 mt-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          {exp.summary && (
                            <p className="text-gray-300 leading-relaxed">{exp.summary}</p>
                          )}
                          {exp.points && (
                            <ul className="space-y-2 text-gray-300 leading-relaxed">
                              {exp.points.map((pt, k) => (
                                <li key={k} className="flex gap-3">
                                  <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-cyan-400" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                      {!isActive && <p className="mt-3 text-xs text-blue-400/80">Click to read more ↓</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default Experience;