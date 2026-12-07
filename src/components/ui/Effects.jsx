import React, { useEffect, useRef, useState } from "react";

/* Interactive particle network that reacts to the cursor */
export const Particles = () => {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d");
    let w, h, raf, mouse = { x: -999, y: -999 };
    const resize = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    resize();
    const n = Math.min(70, Math.floor(innerWidth / 18));
    const pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
    }));
    const move = (e) => { mouse = { x: e.clientX, y: e.clientY }; };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 120) { p.x += dx / d * 1.5; p.y += dy / d * 1.5; }
        ctx.fillStyle = "rgba(96,165,250,.7)";
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dd = Math.hypot(p.x - q.x, p.y - q.y);
          if (dd < 130) {
            ctx.strokeStyle = `rgba(59,130,246,${.25 * (1 - dd / 130)})`;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    addEventListener("resize", resize); addEventListener("mousemove", move);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("mousemove", move); };
  }, []);
  return <canvas ref={ref} className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />;
};

/* Scroll progress bar + back-to-top button */
export const ScrollUI = () => {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => setP(scrollY / (document.documentElement.scrollHeight - innerHeight || 1));
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <div className="fixed top-0 left-0 h-[3px] z-50 bg-gradient-to-r from-blue-500 to-cyan-400" style={{ width: `${p * 100}%` }} />
      <button aria-label="Back to top" onClick={() => scrollTo({ top: 0 })}
        className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-blue-500 text-white shadow-lg transition-all hover:-translate-y-1 ${p > .15 ? "opacity-100" : "opacity-0 pointer-events-none"}`}>↑</button>
    </>
  );
};

/* Cursor-following glow for cards: <div className="spot" {...spotlight}> */
export const spotlight = {
  onMouseMove: (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  },
};

/* Count-up number when scrolled into view */
export const CountUp = ({ to, suffix = "" }) => {
  const ref = useRef(null), [v, setV] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => { const k = Math.min((t - t0) / 1200, 1); setV(Math.round(to * k)); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v}{suffix}</span>;
};
