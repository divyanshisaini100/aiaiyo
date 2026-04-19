"use client";
export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px 80px",
        position: "relative",
        overflow: "hidden",
        background: "#ffffff",
      }}
    >
      {/* Background decorative blobs */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "-5%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,56,92,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "-5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(70,4,121,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 800,
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 16px",
            borderRadius: 14,
            background: "rgba(255,56,92,0.08)",
            border: "1px solid rgba(255,56,92,0.2)",
            marginBottom: 32,
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 600, color: "#ff385c", letterSpacing: "0.32px", textTransform: "uppercase" }}>
            AI Business Strategy
          </span>
        </div>

        {/* Main Heading */}
        <h1
          style={{
            fontSize: "clamp(40px, 6vw, 72px)",
            fontWeight: 700,
            color: "#222222",
            lineHeight: 1.1,
            letterSpacing: "-0.44px",
            marginBottom: 24,
          }}
        >
          Make AI Work for{" "}
          <span
            style={{
              color: "#ff385c",
              position: "relative",
              display: "inline-block",
            }}
          >
            Your Business
            <svg
              style={{
                position: "absolute",
                bottom: -8,
                left: 0,
                width: "100%",
              }}
              viewBox="0 0 300 12"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M2 10 C50 4, 150 2, 298 8"
                stroke="#ff385c"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                opacity="0.5"
              />
            </svg>
          </span>
        </h1>

        {/* Subheading */}
        <p
          style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            fontWeight: 400,
            color: "#6a6a6a",
            lineHeight: 1.6,
            maxWidth: 600,
            margin: "0 auto 48px",
          }}
        >
          We help C-level leaders cut through the AI noise — delivering smart,
          practical solutions that create real business value, not just hype.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            gap: 16,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href="#contact"
            style={{
              padding: "16px 32px",
              borderRadius: 8,
              fontSize: 16,
              fontWeight: 500,
              color: "#ffffff",
              background: "#222222",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#ff385c";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "rgba(0,0,0,0.08) 0px 4px 12px";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#222222";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px";
            }}
          >
            Get Started
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="tel:+919845466500"
            style={{
              padding: "16px 32px",
              borderRadius: 8,
              fontSize: 16,
              fontWeight: 500,
              color: "#222222",
              background: "#ffffff",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              border: "1.5px solid #222222",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#f2f2f2";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#ffffff";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            Let&apos;s Talk
          </a>
        </div>

        {/* Stats Row */}
        <div
          style={{
            display: "flex",
            gap: 48,
            justifyContent: "center",
            marginTop: 72,
            flexWrap: "wrap",
          }}
        >
          {[
            { number: "50+", label: "Executives Advised" },
            { number: "3x", label: "Faster AI Adoption" },
            { number: "100%", label: "Practical Solutions" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 700,
                  color: "#222222",
                  letterSpacing: "-0.44px",
                  lineHeight: 1.1,
                }}
              >
                {stat.number}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 400,
                  color: "#6a6a6a",
                  marginTop: 4,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
