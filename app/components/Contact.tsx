"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      style={{
        padding: "96px 24px",
        background: "#f2f2f2",
      }}
    >
      <div
        style={{
          maxWidth: 1128,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 64,
          alignItems: "start",
        }}
      >
        {/* Left: Info */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 16px",
              borderRadius: 14,
              background: "rgba(255,56,92,0.08)",
              border: "1px solid rgba(255,56,92,0.2)",
              marginBottom: 24,
            }}
          >
            <span style={{ fontSize: 11, fontWeight: 600, color: "#ff385c", letterSpacing: "0.32px", textTransform: "uppercase" }}>
              Contact Us
            </span>
          </div>

          <h2
            style={{
              fontSize: "clamp(28px, 3.5vw, 40px)",
              fontWeight: 700,
              color: "#222222",
              letterSpacing: "-0.44px",
              lineHeight: 1.18,
              marginBottom: 16,
            }}
          >
            Ready to Start Your AI Journey?
          </h2>

          <p
            style={{
              fontSize: 16,
              color: "#6a6a6a",
              lineHeight: 1.7,
              marginBottom: 40,
            }}
          >
            Let&apos;s have a real conversation about where AI can take your business. No sales pitch — just honest, expert guidance.
          </p>

          {/* Contact Details */}
          {[
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
              ),
              label: "Phone",
              value: "+91 9845466500",
              href: "tel:+919845466500",
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              ),
              label: "Email",
              value: "RG@aiaiyo.io",
              href: "mailto:RG@aiaiyo.io",
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "16px 20px",
                borderRadius: 14,
                background: "#ffffff",
                boxShadow: "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px",
                textDecoration: "none",
                marginBottom: 12,
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateX(4px)";
                e.currentTarget.style.boxShadow = "rgba(0,0,0,0.08) 0px 4px 12px";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateX(0)";
                e.currentTarget.style.boxShadow = "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px";
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "rgba(255,56,92,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ff385c",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: 12, color: "#6a6a6a", marginBottom: 2 }}>{item.label}</div>
                <div style={{ fontSize: 15, fontWeight: 500, color: "#222222" }}>{item.value}</div>
              </div>
            </a>
          ))}
        </div>

        {/* Right: Form */}
        <div
          style={{
            background: "#ffffff",
            borderRadius: 20,
            padding: 40,
            boxShadow: "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px",
          }}
        >
          {submitted ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: "rgba(255,56,92,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 24px",
                  color: "#ff385c",
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 600, color: "#222222", marginBottom: 12 }}>
                Message Sent!
              </h3>
              <p style={{ fontSize: 15, color: "#6a6a6a" }}>
                We&apos;ll be in touch within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h3 style={{ fontSize: 20, fontWeight: 600, color: "#222222", marginBottom: 24, letterSpacing: "-0.18px" }}>
                Send us a message
              </h3>

              {[
                { key: "name", label: "Full Name", placeholder: "Jane Smith", type: "text" },
                { key: "email", label: "Work Email", placeholder: "jane@company.com", type: "email" },
                { key: "company", label: "Company", placeholder: "Your company name", type: "text" },
              ].map((field) => (
                <div key={field.key} style={{ marginBottom: 20 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#222222",
                      marginBottom: 8,
                    }}
                  >
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    required
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: 8,
                      border: "1.5px solid #e0e0e0",
                      fontSize: 14,
                      color: "#222222",
                      outline: "none",
                      transition: "border-color 0.15s",
                      fontFamily: "inherit",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#ff385c")}
                    onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
                  />
                </div>
              ))}

              <div style={{ marginBottom: 24 }}>
                <label
                  style={{
                    display: "block",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#222222",
                    marginBottom: 8,
                  }}
                >
                  How can we help?
                </label>
                <textarea
                  placeholder="Tell us about your AI challenges..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    borderRadius: 8,
                    border: "1.5px solid #e0e0e0",
                    fontSize: 14,
                    color: "#222222",
                    outline: "none",
                    resize: "vertical",
                    transition: "border-color 0.15s",
                    fontFamily: "inherit",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#ff385c")}
                  onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "14px 24px",
                  borderRadius: 8,
                  fontSize: 16,
                  fontWeight: 500,
                  color: "#ffffff",
                  background: "#222222",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  transition: "background 0.2s ease",
                  fontFamily: "inherit",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#ff385c")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#222222")}
              >
                Send Message
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
