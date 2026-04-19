"use client";
const posts = [
  {
    tag: "Strategy",
    title: "Why 80% of AI Projects Fail — And How to Be in the 20%",
    excerpt:
      "Most AI initiatives fail not because of technology, but because of strategy. Here's what separates the winners from the rest.",
    readTime: "5 min read",
    date: "Apr 2026",
    accent: "#ff385c",
  },
  {
    tag: "Leadership",
    title: "The C-Suite Guide to Having an AI Conversation Without Feeling Lost",
    excerpt:
      "You don't need to be a data scientist to lead an AI transformation. You just need the right framework.",
    readTime: "4 min read",
    date: "Mar 2026",
    accent: "#460479",
  },
  {
    tag: "Adoption",
    title: "Change Management is the Real AI Challenge — Not the Technology",
    excerpt:
      "The #1 reason AI adoption stalls isn't the model or the data — it's the people. Here's how to get your team on board.",
    readTime: "6 min read",
    date: "Mar 2026",
    accent: "#92174d",
  },
];

export default function Insights() {
  return (
    <section
      id="insights"
      style={{
        padding: "96px 24px",
        background: "#ffffff",
      }}
    >
      <div style={{ maxWidth: 1128, margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: 48,
            flexWrap: "wrap",
            gap: 16,
          }}
        >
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
                marginBottom: 16,
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 600, color: "#ff385c", letterSpacing: "0.32px", textTransform: "uppercase" }}>
                Insights
              </span>
            </div>
            <h2
              style={{
                fontSize: "clamp(28px, 3.5vw, 40px)",
                fontWeight: 700,
                color: "#222222",
                letterSpacing: "-0.44px",
                lineHeight: 1.18,
              }}
            >
              AI Perspectives for Leaders
            </h2>
          </div>
          <a
            href="#insights"
            style={{
              padding: "12px 24px",
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              color: "#222222",
              textDecoration: "none",
              border: "1.5px solid #222222",
              whiteSpace: "nowrap",
              transition: "all 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#222222";
              e.currentTarget.style.color = "#ffffff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#222222";
            }}
          >
            View all articles
          </a>
        </div>

        {/* Article Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {posts.map((post) => (
            <article
              key={post.title}
              style={{
                background: "#ffffff",
                borderRadius: 20,
                overflow: "hidden",
                boxShadow: "rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px",
                transition: "all 0.25s ease",
                cursor: "pointer",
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
              {/* Image placeholder */}
              <div
                style={{
                  height: 180,
                  background: `linear-gradient(135deg, ${post.accent}18 0%, ${post.accent}08 100%)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: `${post.accent}20`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: post.accent,
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                {/* Tag */}
                <div
                  style={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    padding: "4px 12px",
                    borderRadius: 14,
                    background: post.accent,
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#ffffff",
                    letterSpacing: "0.32px",
                  }}
                >
                  {post.tag}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: 24 }}>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    color: "#222222",
                    letterSpacing: "-0.18px",
                    lineHeight: 1.3,
                    marginBottom: 12,
                  }}
                >
                  {post.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "#6a6a6a",
                    lineHeight: 1.6,
                    marginBottom: 20,
                  }}
                >
                  {post.excerpt}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 12,
                    color: "#6a6a6a",
                  }}
                >
                  <span>{post.date}</span>
                  <span style={{ color: post.accent, fontWeight: 500 }}>{post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
