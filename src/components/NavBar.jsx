import React, { useEffect, useState } from "react";

const links = ["home", "about", "experience", "projects", "contact"];

const NavBar = ({ menuOpen, SetMenuOpen }) => {
  const [active, setActive] = useState("home");

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 w-full z-40 bg-[rgba(5,7,13,0.7)] backdrop-blur-lg border-b border-white/10 shadow-lg">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <a href="#home" className="font-mono text-xl font-bold text-white">
            Minu's <span className="text-blue-400">Portfolio</span>
          </a>

          {/* mobile menu */}
          <button
            aria-label="Toggle menu"
            className="relative z-50 text-2xl text-white md:hidden focus:outline-none"
            onClick={() => SetMenuOpen((prev) => !prev)}
          >
            &#9776;
          </button>

          {/* desktop menu */}
          <div className="hidden md:flex items-center space-x-1">
            {links.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`relative px-3 py-2 text-sm capitalize transition-colors ${
                  active === id ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {id}
                <span
                  className={`absolute left-3 right-3 -bottom-0.5 h-0.5 rounded bg-gradient-to-r from-blue-500 to-cyan-400 transition-transform duration-300 origin-left ${
                    active === id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;