"use client";
export default function About() {
  return (
    <section
      id="about"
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
          alignItems: "center",
        }}
      >
        {/* Left: Visual */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              borderRadius: 32,
              background: "linear-gradient(135deg, #222222 0%, #3f3f3f 100%)",
              padding: 48,
              color: "#ffffff",
              boxShadow: "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px",
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 16 }}>🤝</div>
            <p
              style={{
                fontSize: 22,
                fontWeight: 600,
                lineHeight: 1.3,
                letterSpacing: "-0.44px",
                marginBottom: 16,
              }}
            >
              &ldquo;AI isn&apos;t magic — it&apos;s a business tool that requires the right strategy.&rdquo;
            </p>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>
              We cut through the noise to deliver real, measurable outcomes.
            </p>
          </div>

          {/* Floating stat card */}
          <div
            style={{
              position: "absolute",
              bottom: -24,
              right: -24,
              background: "#ffffff",
              borderRadius: 20,
              padding: "20px 24px",
              boxShadow: "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px",
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 700, color: "#ff385c", letterSpacing: "-0.44px" }}>
              50+
            </div>
            <div style={{ fontSize: 13, color: "#6a6a6a", marginTop: 2 }}>
              Leaders Advised
            </div>
          </div>
        </div>

        {/* Right: Content */}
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
              About Us
            </span>
          </div>

          <h2
            style={{
              fontSize: "clamp(28px, 3.5vw, 40px)",
              fontWeight: 700,
              color: "#222222",
              letterSpacing: "-0.44px",
              lineHeight: 1.18,
              marginBottom: 24,
            }}
          >
            Clarity in a World of AI Confusion
          </h2>

          <p
            style={{
              fontSize: 16,
              fontWeight: 400,
              color: "#6a6a6a",
              lineHeight: 1.7,
              marginBottom: 20,
            }}
          >
            AiAiYo was founded to solve a real problem: every business leader knows AI is important,
            but very few know what to actually do with it. We bridge that gap.
          </p>

          <p
            style={{
              fontSize: 16,
              fontWeight: 400,
              color: "#6a6a6a",
              lineHeight: 1.7,
              marginBottom: 32,
            }}
          >
            Our team combines deep technical expertise with business acumen — so we speak your language,
            not just the language of data scientists.
          </p>

          {/* Points */}
          {[
            "No jargon, just actionable insights",
            "Tailored to your industry and scale",
            "Focus on ROI, not technology theater",
          ].map((point) => (
            <div
              key={point}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 0",
                borderBottom: "1px solid #e0e0e0",
                fontSize: 15,
                fontWeight: 500,
                color: "#222222",
              }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background: "#ff385c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              {point}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
