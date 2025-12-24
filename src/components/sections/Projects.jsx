import React from "react";
import RevealOnScroll from "./RevealOnScroll";

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Featured Technical Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project 1 */}
            <div className="p-6 border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all rounded-lg">
              <h3 className="text-xl font-bold mb-2">Movie Application</h3>
              <p className="text-gray-400">
                A dynamic React application that allows users to search, filter,
                and explore movies of their choice. Optimized for performance
                and fully responsive across devices.
              </p>
              <div className="flex flex-wrap gap-2">
                {["React", "React-Hooks", "Debouncing", "TailwindCSS"].map(
                  (tech, index) => (
                    <span
                      key={index}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://minuvalentina-movieapp.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View Project⮕
                </a>
                <a
                  href="https://github.com/Minu-Valentina18/Movie-app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  🚀 GitHub
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="p-6 border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all rounded-lg">
              <h3 className="text-xl font-bold mb-2">
                Employee Management - CRUD
              </h3>
              <p className="text-gray-400">
                Employee Management System (React + Redux) Developed a
                full-featured Employee Management application implementing CRUD
                operations with React and Redux. The system allows users to add,
                edit, update, delete, and search employee records efficiently.
              </p>
              <div className="flex flex-wrap gap-2">
                {["React", "Redux", "CRUD", "Model", "Global Search"].map(
                  (tech, index) => (
                    <span
                      key={index}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://minuvalentina-employeemanagement.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View Project⮕
                </a>
                <a
                  href="https://github.com/Minu-Valentina18/employee-management-crud"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  🚀 GitHub
                </a>
              </div>
            </div>
            {/* Project 3 */}
            <div className="p-6 border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all rounded-lg">
              <h3 className="text-xl font-bold mb-2">Recipe Application</h3>
              <p className="text-gray-400">
                A React-based recipe discovery platform that allows users to
                search for recipes based on available ingredients and manage
                favorites. Supports global search and intuitive UI interactions.
              </p>
              <div className="flex flex-wrap gap-2">
                {["React", "Filter", "Sort", "API", "Global Search"].map(
                  (tech, index) => (
                    <span
                      key={index}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://minuvalentina-recipeapp.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View Project⮕
                </a>
                <a
                  href="https://github.com/Minu-Valentina18/RecipeeApp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  🚀 GitHub
                </a>
              </div>
            </div>
  {/* Project portfolio */}
            <div className="p-6 border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all rounded-lg">
              <h3 className="text-xl font-bold mb-2">My Own Portfolio</h3>
              <p className="text-gray-400">
               Built a fully responsive, single-page portfolio with smooth animations and interactive UI. Integrated EmailJS for contact form submissions, focusing on performance, 
               accessibility, and mobile-first design. </p>
              <div className="flex flex-wrap gap-2">
                {["React", "TailwindCSS", "Animations", "SPA", "EmailJS"].map(
                  (tech, index) => (
                    <span
                      key={index}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              <div className="flex justify-between items-center">
                <a
                  href="https://minu-valentina-portfolio.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View Project⮕
                </a>
                <a
                  href="https://github.com/Minu-Valentina18/MinuValentina-Portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  🚀 GitHub
                </a>
              </div>
            </div>

          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default Projects;
