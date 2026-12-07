import React, { useEffect } from "react";

const Background = () => {
  useEffect(() => {
    const root = document.documentElement;
    const onMove = (e) => {
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <div className="aurora" aria-hidden="true">
        <div className="aurora-blob w-[420px] h-[420px] bg-blue-600 -top-20 -left-20" />
        <div className="aurora-blob w-[380px] h-[380px] bg-cyan-500 bottom-0 right-0" style={{ animationDelay: "-6s" }} />
        <div className="aurora-blob w-[300px] h-[300px] bg-indigo-600 top-1/2 left-1/2" style={{ animationDelay: "-11s" }} />
      </div>
      <div className="cursor-glow" aria-hidden="true" />
    </>
  );
};

export default Background;