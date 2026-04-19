"use client";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <section
      style={{
        padding: "64px 24px",
        background: "#ff385c",
      }}
    >
      <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <h2
          style={{
            fontSize: "clamp(24px, 3vw, 32px)",
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-0.44px",
            marginBottom: 12,
          }}
        >
          Get AI Insights in Your Inbox
        </h2>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", marginBottom: 32, lineHeight: 1.6 }}>
          Weekly perspectives on AI strategy, adoption, and what&apos;s actually working for business leaders.
        </p>

        {subscribed ? (
          <div
            style={{
              background: "rgba(255,255,255,0.2)",
              borderRadius: 14,
              padding: "16px 24px",
              color: "#ffffff",
              fontSize: 16,
              fontWeight: 500,
            }}
          >
            ✓ You&apos;re subscribed! Welcome aboard.
          </div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}
            style={{
              display: "flex",
              gap: 8,
              maxWidth: 480,
              margin: "0 auto",
              flexWrap: "wrap",
            }}
          >
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                flex: 1,
                minWidth: 220,
                padding: "14px 20px",
                borderRadius: 8,
                border: "none",
                fontSize: 15,
                color: "#222222",
                outline: "none",
                fontFamily: "inherit",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "14px 28px",
                borderRadius: 8,
                border: "2px solid #ffffff",
                background: "transparent",
                fontSize: 15,
                fontWeight: 500,
                color: "#ffffff",
                cursor: "pointer",
                transition: "all 0.15s",
                fontFamily: "inherit",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#ffffff";
                e.currentTarget.style.color = "#ff385c";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#ffffff";
              }}
            >
              Subscribe
            </button>
          </form>
        )}

        <p style={{ marginTop: 16, fontSize: 12, color: "rgba(255,255,255,0.6)" }}>
          No spam. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
