import React from "react";
import RevealOnScroll from "./RevealOnScroll";

const Home = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative">
      <RevealOnScroll>
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Hi, I'm Minu Valentina Z
          </h1>
          <p className="text-gray-300 text-lg mb-8 max-w-lg mx-auto">
Evolved from Product Engineer to Lead Engineer and now a Certified Project Manager, combining technical expertise with project leadership.          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6">
            <a href="#projects" className="bg-blue-500 text-white py-3 px-6 rounded font-medium hover:-translate-y-0.5 hover:shadow-lg transition">
              View Projects
            </a>
            <a href="#contact" className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium hover:bg-blue-500/20 transition">
              Contact Me
            </a>
          </div>
          <div className="flex justify-center gap-6">
            <a href="https://www.linkedin.com/in/minu-valentina-z/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
              LinkedIn⮕
            </a>
            <a href="https://github.com/Minu-Valentina18" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
              🚀 GitHub
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default Home;
