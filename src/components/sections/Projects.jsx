import React from "react";
import RevealOnScroll from "./RevealOnScroll";
import TiltCard from "../ui/TiltCard";

const projects = [
  {
    title: "Movie Application",
    description:
      "A dynamic React application that allows users to search, filter, and explore movies of their choice. Optimized for performance and fully responsive across devices.",
    tech: ["React", "React-Hooks", "Debouncing", "TailwindCSS"],
    live: "https://minuvalentina-movieapp.netlify.app/",
    github: "https://github.com/Minu-Valentina18/Movie-app",
  },
  {
    title: "Employee Management - CRUD",
    description:
      "Employee Management System (React + Redux) Developed a full-featured Employee Management application implementing CRUD operations with React and Redux. The system allows users to add, edit, update, delete, and search employee records efficiently.",
    tech: ["React", "Redux", "CRUD", "Model", "Global Search"],
    live: "https://minuvalentina-employeemanagement.netlify.app/",
    github: "https://github.com/Minu-Valentina18/employee-management-crud",
  },
  {
    title: "Recipe Application",
    description:
      "A React-based recipe discovery platform that allows users to search for recipes based on available ingredients and manage favorites. Supports global search and intuitive UI interactions.",
    tech: ["React", "Filter", "Sort", "API", "Global Search"],
    live: "https://minuvalentina-recipeapp.netlify.app/",
    github: "https://github.com/Minu-Valentina18/RecipeeApp",
  },
  {
    title: "My Own Portfolio",
    description:
      "Built a fully responsive, single-page portfolio with smooth animations and interactive UI. Integrated EmailJS for contact form submissions, focusing on performance, accessibility, and mobile-first design.",
    tech: ["React", "TailwindCSS", "Animations", "SPA", "EmailJS"],
    live: "https://minu-valentina-portfolio.netlify.app/",
    github: "https://github.com/Minu-Valentina18/MinuValentina-Portfolio",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="min-h-screen flex items-center justify-center py-20">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Featured Technical Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <TiltCard key={p.title} max={7} className="glass-card p-6 flex flex-col">
                <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                <p className="text-gray-400 mb-4 flex-1">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tech.map((tech) => (
                    <span key={tech} className="chip bg-blue-500/10 text-blue-400 py-1 px-3 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-cyan-300 hover:translate-x-1 transition-all">
                    View Project⮕
                  </a>
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-cyan-300 transition-colors">
                    🚀 GitHub
                  </a>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default Projects;