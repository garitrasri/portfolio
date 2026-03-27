"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { personal } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Replace with your preferred form handler (Formspree, Resend, etc.)
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  const inputStyle = {
    width: "100%",
    backgroundColor: "transparent",
    border: "none",
    borderBottom: "1px solid var(--rule)",
    padding: "10px 0",
    fontSize: "0.9rem",
    color: "var(--ink)",
    outline: "none",
    transition: "border-color 0.2s",
  } as React.CSSProperties;

  return (
    <section
      id="contact"
      ref={ref}
      className="px-8 md:px-20 lg:px-32 py-28 relative"
    >
      {/* Background index */}
      <span
        className="absolute right-8 md:right-20 top-1/2 -translate-y-1/2 font-serif select-none pointer-events-none"
        style={{ fontSize: "18vw", color: "var(--paper-secondary)", lineHeight: 1 }}
        aria-hidden
      >
        05
      </span>

      <div className="relative z-10 max-w-xl">
        <motion.p
          className="section-label mb-4"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Let's talk
        </motion.p>

        <motion.h2
          className="font-serif mb-4"
          style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Contact
        </motion.h2>

        <motion.p
          className="text-sm mb-12 leading-relaxed"
          style={{ color: "var(--ink-muted)" }}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Available for new opportunities and collaborations. Reach me directly at{" "}
          <a
            href={`mailto:${personal.email}`}
            style={{ color: "var(--ink)", textDecoration: "underline" }}
          >
            {personal.email}
          </a>{" "}
          or through the form below.
        </motion.p>

        {status === "sent" ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm py-10 text-center"
            style={{ color: "var(--ink-muted)", border: "1px solid var(--rule)", borderRadius: 12 }}
          >
            Message sent. I'll get back to you soon.
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-8"
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="section-label block mb-2" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="Your name"
                  onFocus={(e) => (e.target.style.borderBottomColor = "var(--ink)")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "var(--rule)")}
                />
              </div>
              <div>
                <label className="section-label block mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="your@email.com"
                  onFocus={(e) => (e.target.style.borderBottomColor = "var(--ink)")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "var(--rule)")}
                />
              </div>
            </div>

            <div>
              <label className="section-label block mb-2" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                style={{ ...inputStyle, resize: "none" }}
                placeholder="What's on your mind?"
                onFocus={(e) => (e.target.style.borderBottomColor = "var(--ink)")}
                onBlur={(e) => (e.target.style.borderBottomColor = "var(--rule)")}
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-full transition-all duration-200 disabled:opacity-50"
              style={{ backgroundColor: "var(--ink)", color: "var(--paper)" }}
            >
              {status === "sending" ? "Sending…" : "Send message →"}
            </button>
          </motion.form>
        )}
      </div>

      {/* Footer */}
      <motion.div
        className="mt-24 pt-10"
        style={{ borderTop: "1px solid var(--rule)" }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
      >
        <div className="flex flex-wrap justify-between items-center gap-4">
          <p className="text-xs" style={{ color: "var(--ink-faint)" }}>
            © {new Date().getFullYear()} {personal.name}
          </p>
          <div className="flex gap-6">
            <a
              href={`mailto:${personal.email}`}
              className="text-xs transition-colors"
              style={{ color: "var(--ink-muted)" }}
            >
              Email
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs transition-colors"
              style={{ color: "var(--ink-muted)" }}
            >
              LinkedIn
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
