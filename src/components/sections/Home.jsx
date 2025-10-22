import React from "react";
import RevealOnScroll from "./RevealOnScroll";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative"
    >
      <RevealOnScroll>
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-right">
            Hi I'm Minu Valentina Z
          </h1>
          <p className="text-gray text-lg mb-8 maz-w-lg mx-auto">
            Frontend Developer — crafting sleek, responsive, and user-focused
            web experiences.. turning ideas into interactive user-focused
            elegant interfaces.
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="#projects"
              className="bg-blue-500 text-white
                py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 
                hover:shadow-[0,0,15px_rgba(59,130,246,0.4)]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="border border-blue-500/50 text-blue py-3 px-6 rounded font-medium 
                                transition-all duration-200 hover:-translate-y-0.5 
                 hover:shadow-[0,0,15px_rgba(59,130,246,0.1)] hover:bg-blue-500/50"
            >
              Contact Me
            </a>
          </div>
           <div className='p-6  justify-center space-x-10 items-center '>
              <a href='https://www.linkedin.com/in/minu-valentina-z/' target="_blank"  rel="noopener noreferrer" className='text-blue-400 hover:text-blue-300 transition-colors'>LinkedIn⮕</a>
              <a href='https://github.com/Minu-Valentina18' target="_blank"  rel="noopener noreferrer" className='text-blue-400 hover:text-blue-300 transition-colors'>🚀 GitHub</a>
            </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default Home;
