import React, { useRef } from "react";
import RevealOnScroll from "./RevealOnScroll";

const Home = () => {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--hx", `${((e.clientX - r.left) / r.width - 0.5) * 2}`);
    el.style.setProperty("--hy", `${((e.clientY - r.top) / r.height - 0.5) * 2}`);
  };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-4"
    >
      {/* parallax orbs reacting to the mouse */}
      <div
        aria-hidden="true"
        className="absolute w-72 h-72 rounded-full bg-blue-500/20 blur-3xl transition-transform duration-300 ease-out"
        style={{ top: "18%", left: "12%", transform: "translate(calc(var(--hx,0) * -40px), calc(var(--hy,0) * -40px))" }}
      />
      <div
        aria-hidden="true"
        className="absolute w-80 h-80 rounded-full bg-cyan-400/15 blur-3xl transition-transform duration-300 ease-out"
        style={{ bottom: "12%", right: "10%", transform: "translate(calc(var(--hx,0) * 55px), calc(var(--hy,0) * 55px))" }}
      />

      <RevealOnScroll>
        <div className="text-center z-10 px-4 relative">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 pb-2 text-shimmer">
            Hi, I'm Minu Valentina Z
          </h1>
          <p className="text-gray-300 text-lg mb-4 max-w-2xl mx-auto">
            Evolved from Product Engineer to Lead Engineer and now a Program Manager, combining strong technical expertise with strategic planning, cross-functional leadership, and end-to-end project delivery.
          </p>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Passionate about driving business outcomes, streamlining processes, managing multiple projects, and bringing people and technology together to deliver meaningful results.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6">
            <a
              href="#projects"
              className="bg-blue-500 text-white py-3 px-6 rounded-lg font-medium hover:-translate-y-1 hover:bg-blue-400 hover:shadow-[0_10px_30px_-8px_rgba(59,130,246,0.8)] transition-all"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="border border-blue-500/50 text-blue-400 py-3 px-6 rounded-lg font-medium hover:bg-blue-500/20 hover:-translate-y-1 transition-all"
            >
              Contact Me
            </a>
          </div>
          <div className="flex justify-center gap-6">
            <a href="https://www.linkedin.com/in/minu-valentina-z/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-cyan-300 hover:-translate-y-0.5 transition-all">
              LinkedIn⮕
            </a>
            <a href="https://github.com/Minu-Valentina18" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-cyan-300 hover:-translate-y-0.5 transition-all">
              🚀 GitHub
            </a>
          </div>
        </div>
      </RevealOnScroll>

      <a href="#about" aria-label="Scroll to about" className="absolute bottom-8 left-1/2 -translate-x-1/2 float-slow text-gray-500 hover:text-blue-400 text-2xl transition-colors">
        ↓
      </a>
    </section>
  );
};

export default Home;