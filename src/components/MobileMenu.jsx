import React from "react";

const MobileMenu = ({ menuOpen, SetMenuOpen }) => (
  <div className={`fixed top-0 left-0 w-full bg-[rgba(0,0,0,0.8)] z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out
      ${menuOpen ? "h-screen opacity-100 pointer-events-auto" : "h-0 opacity-0 pointer-events-none"}`}>
    <button
      className="absolute top-6 right-6 text-white text-3xl focus:outline-none"
      onClick={() => SetMenuOpen(false)}
      aria-label="Close Menu"
    >
      &times;
    </button>
    {["home","about","experience","projects","contact"].map((section) => (
      <a
        key={section}
        href={`#${section}`}
        className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300 ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
        onClick={() => SetMenuOpen(false)}
      >
        {section.charAt(0).toUpperCase() + section.slice(1)}
      </a>
    ))}
  </div>
);

export default MobileMenu;