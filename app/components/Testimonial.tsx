export default function Testimonial() {
  return (
    <section
      style={{
        padding: "96px 24px",
        background: "#222222",
      }}
    >
      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        {/* Stars */}
        <div style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 32 }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#ff385c">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>

        {/* Quote */}
        <blockquote
          style={{
            fontSize: "clamp(20px, 3vw, 28px)",
            fontWeight: 500,
            color: "#ffffff",
            lineHeight: 1.5,
            letterSpacing: "-0.18px",
            marginBottom: 40,
            fontStyle: "italic",
          }}
        >
          &ldquo;AiAiYo completely transformed how we think about AI. Before, we were drowning in vendor
          promises and buzzwords. Now we have a clear roadmap and our team is actually excited about the
          transformation ahead.&rdquo;
        </blockquote>

        {/* Author */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #ff385c, #e00b41)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            J
          </div>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#ffffff" }}>J. Lee</div>
            <div style={{ fontSize: 14, color: "rgba(255,255,255,0.6)" }}>Chief Executive Officer</div>
          </div>
        </div>

        {/* Decorative quotes */}
        <div
          style={{
            position: "relative",
            marginTop: 64,
            display: "flex",
            justifyContent: "center",
            gap: 48,
            opacity: 0.15,
          }}
        >
          <svg width="48" height="48" viewBox="0 0 24 24" fill="#ffffff">
            <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1zm12 0c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
