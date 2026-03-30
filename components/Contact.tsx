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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setStatus("sending");
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) throw new Error("Failed");
    setStatus("sent");
  } catch {
    setStatus("error");
  }
};

  return (
    <section id="contact" ref={ref} style={{ padding: "7rem 8rem", position: "relative", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute", bottom: 0, right: 0, width: "500px", height: "500px",
          background: "radial-gradient(circle, rgba(200,96,42,0.06) 0%, transparent 70%)",
          filter: "blur(80px)", pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", zIndex: 10, maxWidth: "42rem" }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c8602a", fontWeight: 600, marginBottom: "1rem" }}
        >
          Let's talk
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
            fontFamily: "Playfair Display, Georgia, serif",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--ink)",
            marginBottom: "1rem",
          }}
        >
          Get in Touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ fontSize: "1rem", color: "var(--ink-muted)", lineHeight: 1.7, marginBottom: "3rem" }}
        >
          Available for new opportunities. Reach me at{" "}
          <a href={`mailto:${personal.email}`} style={{ color: "#c8602a", textDecoration: "underline" }}>
            {personal.email}
          </a>{" "}
          or through the form below.
        </motion.p>

        {status === "sent" ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              padding: "3rem",
              textAlign: "center",
              border: "1px solid var(--rule)",
              borderRadius: "1rem",
              color: "var(--ink-muted)",
              fontSize: "0.9rem",
              backgroundColor: "var(--paper-card)",
            }}
            
          >
            ✓ Message sent! I will get back to you soon.
          </motion.div>
          
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
              {[
                { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
              ].map(({ id, label, type, placeholder }) => (
                <div key={id}>
                  <label
                    htmlFor={id}
                    style={{ display: "block", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--ink-muted)", fontWeight: 600, marginBottom: "0.5rem" }}
                  >
                    {label}
                  </label>
                  <input
                    id={id}
                    name={id}
                    type={type}
                    required
                    value={form[id as keyof typeof form]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    onFocus={(e) => { e.target.style.borderColor = "#c8602a"; e.target.style.boxShadow = "0 0 0 3px rgba(200,96,42,0.08)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "var(--rule)"; e.target.style.boxShadow = "none"; }}
                    style={{
                      width: "100%", padding: "0.75rem 1rem", fontSize: "0.875rem",
                      border: "1px solid var(--rule)", borderRadius: "0.75rem",
                      backgroundColor: "var(--paper-card)", color: "var(--ink)",
                      outline: "none", transition: "all 0.2s",
                    }}
                  />
                </div>
              ))}
            </div>

            <div>
              <label
                htmlFor="message"
                style={{ display: "block", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--ink-muted)", fontWeight: 600, marginBottom: "0.5rem" }}
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="What's on your mind?"
                onFocus={(e) => { e.target.style.borderColor = "#c8602a"; e.target.style.boxShadow = "0 0 0 3px rgba(200,96,42,0.08)"; }}
                onBlur={(e) => { e.target.style.borderColor = "var(--rule)"; e.target.style.boxShadow = "none"; }}
                style={{
                  width: "100%", padding: "0.75rem 1rem", fontSize: "0.875rem",
                  border: "1px solid var(--rule)", borderRadius: "0.75rem",
                  backgroundColor: "var(--paper-card)", color: "var(--ink)",
                  outline: "none", resize: "none", transition: "all 0.2s",
                  fontFamily: "inherit",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(200,96,42,0.35)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(200,96,42,0.2)"; }}
              style={{
                alignSelf: "flex-start",
                padding: "0.875rem 2rem",
                fontSize: "0.875rem",
                fontWeight: 600,
                borderRadius: "9999px",
                backgroundColor: "#c8602a",
                color: "#fff",
                border: "none",
                cursor: status === "sending" ? "not-allowed" : "pointer",
                opacity: status === "sending" ? 0.7 : 1,
                boxShadow: "0 4px 20px rgba(200,96,42,0.2)",
                transition: "all 0.3s",
              }}
            >
              {status === "sending" ? "Sending…" : "Send message →"}
            </button>
          </motion.form>
        )}
        {status === "error" && (
  <p style={{ color: "red", fontSize: "0.875rem", marginTop: "0.5rem" }}>
    Something went wrong. Please email me directly.
  </p>
)}
      </div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              style={{ marginTop: "6rem", paddingTop: "2.5rem", borderTop: "1px solid var(--rule)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}
            />
          </section>
        );
      }