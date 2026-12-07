import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import RevealOnScroll from "./RevealOnScroll";

const { VITE_SERVICE_ID: SERVICE, VITE_TEMPLATE_ID: TEMPLATE, VITE_PUBLIC_KEY: KEY } = import.meta.env;
const MAX = 1000;
const input = "w-full px-4 py-3 rounded border bg-white/5 text-white focus:outline-none focus:bg-blue-500/5 transition";

const Contact = () => {
  const form = useRef(null);
  const last = useRef(0);
  const [data, setData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", msg: "" });

  const set = (k) => (e) => {
    setData({ ...data, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: "" });
  };

  const validate = () => {
    const e = {};
    if (data.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email)) e.email = "Please enter a valid email.";
    if (data.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (form.current.company.value) return; // honeypot: bots fill this, humans never see it
    if (!validate()) return;
    if (!SERVICE || !TEMPLATE || !KEY)
      return setStatus({ type: "error", msg: "EmailJS isn't configured. Add VITE_SERVICE_ID, VITE_TEMPLATE_ID and VITE_PUBLIC_KEY (see .env.example)." });
    if (Date.now() - last.current < 30000)
      return setStatus({ type: "error", msg: "Please wait a few seconds before sending another message." });

    setStatus({ type: "sending", msg: "" });
    try {
      await emailjs.sendForm(SERVICE, TEMPLATE, form.current, KEY);
      last.current = Date.now();
      setData({ name: "", email: "", message: "" });
      setStatus({ type: "success", msg: "Message sent! I'll get back to you soon." });
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus({ type: "error", msg: `Couldn't send${err?.text ? `: ${err.text}` : ""}. Please try again or email me directly.` });
    }
  };

  const sending = status.type === "sending";
  const field = (k) => `${input} ${errors[k] ? "border-red-500/70" : "border-white/10 focus:border-blue-500"}`;

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center py-20 px-4">
      <RevealOnScroll>
        <div className="w-full max-w-md mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Get In Touch</h2>
          <form ref={form} className="space-y-4" onSubmit={handleSubmit} noValidate>
            <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <div>
              <input type="text" name="name" placeholder="Your Name" value={data.name} onChange={set("name")} className={field("name")} />
              {errors.name && <p className="text-red-400 text-sm mt-1 text-left">{errors.name}</p>}
            </div>
            <div>
              <input type="email" name="email" placeholder="example@gmail.com" value={data.email} onChange={set("email")} className={field("email")} />
              {errors.email && <p className="text-red-400 text-sm mt-1 text-left">{errors.email}</p>}
            </div>
            <div>
              <textarea name="message" rows={5} maxLength={MAX} placeholder="Your Message..." value={data.message} onChange={set("message")} className={field("message")} />
              <div className="flex justify-between text-sm mt-1">
                <span className="text-red-400">{errors.message}</span>
                <span className="text-gray-500">{data.message.length}/{MAX}</span>
              </div>
            </div>
            <button type="submit" disabled={sending}
              className="w-full bg-blue-500 text-white py-3 rounded-2xl font-medium hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(59,130,246,0.5)] transition disabled:opacity-60 disabled:hover:translate-y-0 flex items-center justify-center gap-2">
              {sending && <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />}
              {sending ? "Sending..." : "Send Message"}
            </button>
            <div aria-live="polite">
              {status.msg && (
                <p className={`toast rounded p-3 text-sm ${status.type === "success" ? "bg-green-500/10 text-green-400 border border-green-500/30" : "bg-red-500/10 text-red-400 border border-red-500/30"}`}>
                  {status.type === "success" ? "✅ " : "⚠️ "}{status.msg}
                </p>
              )}
            </div>
          </form>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default Contact;
