"use client";
const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
    title: "Strategy Design",
    description:
      "Customized AI roadmaps aligned with your organizational objectives. We cut through the complexity to deliver a clear, actionable path forward.",
    features: ["Executive AI workshops", "Roadmap development", "ROI modeling", "Risk assessment"],
    accent: "#ff385c",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
      </svg>
    ),
    title: "Opportunity Mapping",
    description:
      "Identifying where AI delivers authentic value within your existing processes — not AI for AI's sake, but real efficiency and competitive advantage.",
    features: ["Process audit", "Value identification", "Competitive analysis", "Quick-win targeting"],
    accent: "#460479",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: "Change Enablement",
    description:
      "Supporting your teams through AI adoption without creating disruption. We ensure your people are ready, willing, and able to embrace transformation.",
    features: ["Team training programs", "Change communication", "Adoption tracking", "Ongoing support"],
    accent: "#92174d",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        padding: "96px 24px",
        background: "#ffffff",
      }}
    >
      <div style={{ maxWidth: 1128, margin: "0 auto" }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 16px",
              borderRadius: 14,
              background: "rgba(255,56,92,0.08)",
              border: "1px solid rgba(255,56,92,0.2)",
              marginBottom: 20,
            }}
          >
            <span style={{ fontSize: 11, fontWeight: 600, color: "#ff385c", letterSpacing: "0.32px", textTransform: "uppercase" }}>
              What We Do
            </span>
          </div>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 42px)",
              fontWeight: 700,
              color: "#222222",
              letterSpacing: "-0.44px",
              lineHeight: 1.18,
              marginBottom: 16,
            }}
          >
            Services Built for Real Results
          </h2>
          <p
            style={{
              fontSize: 16,
              fontWeight: 400,
              color: "#6a6a6a",
              maxWidth: 520,
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Three core offerings that take you from AI confusion to confident execution.
          </p>
        </div>

        {/* Service Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              style={{
                background: "#ffffff",
                borderRadius: 20,
                padding: 32,
                boxShadow: "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px",
                transition: "all 0.25s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "rgba(0,0,0,0.08) 0px 4px 12px";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px";
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: `${service.accent}12`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: service.accent,
                  marginBottom: 24,
                }}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  color: "#222222",
                  letterSpacing: "-0.44px",
                  lineHeight: 1.18,
                  marginBottom: 12,
                }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                  color: "#6a6a6a",
                  lineHeight: 1.6,
                  marginBottom: 24,
                }}
              >
                {service.description}
              </p>

              {/* Features */}
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "6px 0",
                      fontSize: 13,
                      fontWeight: 400,
                      color: "#222222",
                      borderBottom: "1px solid #f2f2f2",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={service.accent}
                      strokeWidth="2.5"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  marginTop: 24,
                  fontSize: 14,
                  fontWeight: 500,
                  color: service.accent,
                  textDecoration: "none",
                  transition: "gap 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.gap = "10px")}
                onMouseLeave={(e) => (e.currentTarget.style.gap = "6px")}
              >
                Learn more
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
