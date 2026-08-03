"use client";
import { useState } from "react";
import QuestionCard from "./QuestionCard";

const categories = ["Technical", "Behavioral", "Role-Specific"];
const categoryMeta = {
  Technical:       { color: "#3b82f6", dim: "rgba(59,130,246,0.1)",  border: "rgba(59,130,246,0.2)"  },
  Behavioral:      { color: "#a78bfa", dim: "rgba(167,139,250,0.1)", border: "rgba(167,139,250,0.2)" },
  "Role-Specific": { color: "#34d399", dim: "rgba(52,211,153,0.1)",  border: "rgba(52,211,153,0.2)"  },
};

function CopyAllButton({ questions }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = questions
      .map(
        (q, i) =>
          `Q${i + 1} [${q.category}]\n${q.question}\n\nAssessing: ${q.assessment}\n\nYour angle: ${q.angle}`
      )
      .join("\n\n---\n\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable — fail silently
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "24px" }}>
      <button
        onClick={handleCopy}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "13px",
          fontWeight: 500,
          color: copied ? "#34d399" : "#9ca3af",
          background: copied ? "rgba(52,211,153,0.08)" : "rgba(255,255,255,0.04)",
          border: `1px solid ${copied ? "rgba(52,211,153,0.25)" : "#1f2937"}`,
          borderRadius: "8px",
          padding: "8px 14px",
          cursor: "pointer",
          fontFamily: "inherit",
          transition: "all 0.25s ease",
        }}
        onMouseEnter={(e) => {
          if (!copied) {
            e.currentTarget.style.color = "#e5e7eb";
            e.currentTarget.style.borderColor = "#374151";
          }
        }}
        onMouseLeave={(e) => {
          if (!copied) {
            e.currentTarget.style.color = "#9ca3af";
            e.currentTarget.style.borderColor = "#1f2937";
          }
        }}
      >
        <span>{copied ? "✓" : "⎘"}</span>
        <span>{copied ? "Copied to clipboard" : "Copy all questions"}</span>
      </button>
    </div>
  );
}

export default function PrepKit({ data, onReset }) {
  const grouped = categories.reduce((acc, cat) => {
    acc[cat] = data.questions.filter((q) => q.category === cat);
    return acc;
  }, {});

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0c",
      fontFamily: "'Inter', system-ui, sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0ms !important;
            transition-duration: 0ms !important;
          }
        }
        @media (max-width: 768px) {
          .prep-main { padding: 88px 24px 48px !important; }
        }
        .reset-btn {
          font-size: 13px;
          font-weight: 500;
          color: #9ca3af;
          background: none;
          border: 1px solid #1f2937;
          border-radius: 8px;
          padding: 7px 14px;
          cursor: pointer;
          font-family: inherit;
          transition: color 0.25s ease, border-color 0.25s ease;
        }
        .reset-btn:hover {
          color: #e5e7eb;
          border-color: #374151;
        }
      `}</style>

      {/* Ambient blobs */}
      <div style={{
        position: "fixed", top: "-10%", right: "-5%",
        width: "560px", height: "560px",
        borderRadius: "9999px", background: "#3b82f6",
        opacity: 0.045, filter: "blur(130px)",
        pointerEvents: "none", zIndex: 0,
      }} />
      <div style={{
        position: "fixed", bottom: "-10%", left: "-5%",
        width: "560px", height: "560px",
        borderRadius: "9999px", background: "#6366f1",
        opacity: 0.045, filter: "blur(130px)",
        pointerEvents: "none", zIndex: 0,
      }} />

      {/* Dot grid */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
        backgroundSize: "28px 28px", opacity: 0.022,
      }} />

      {/* Fixed header */}
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0,
        height: "72px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 40px",
        borderBottom: "1px solid #1f2937",
        background: "rgba(10,10,12,0.88)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        zIndex: 100,
      }}>
        <h1 style={{
          fontSize: "28px",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
        }}>
          <span style={{ color: "#f3f4f6" }}>Interv</span>
          <span style={{ color: "#6366f1" }}>AI</span>
        </h1>
        <div style={{ marginLeft: "auto" }}>
          <button className="reset-btn" onClick={onReset}>
            ← New prep kit
          </button>
        </div>
      </header>

      {/* Main content */}
      <main
        className="prep-main"
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          padding: "100px 40px 64px",
          position: "relative",
          zIndex: 1,
          animation: "fadeUp 0.5s cubic-bezier(0.16,1,0.3,1) both",
        }}
      >
        {/* Summary card */}
        <div style={{
          background: "#111114",
          border: "1px solid #1f2937",
          borderRadius: "12px",
          padding: "24px",
          marginBottom: "24px",
        }}>
          <div style={{
            display: "flex", alignItems: "center",
            gap: "8px", marginBottom: "12px",
          }}>
            <span style={{
              width: "18px", height: "18px", borderRadius: "50%",
              background: "rgba(99,102,241,0.15)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "10px", color: "#818cf8", flexShrink: 0,
            }}>
              ★
            </span>
            <p style={{
              fontSize: "11px", fontWeight: 700,
              letterSpacing: "0.1em", textTransform: "uppercase",
              color: "#6b7280",
            }}>
              What this role cares about
            </p>
          </div>
          <p style={{ fontSize: "15px", lineHeight: 1.7, color: "#e5e7eb" }}>
            {data.companySummary}
          </p>
        </div>

        {/* Copy all questions button */}
        <CopyAllButton questions={data.questions} />

        {/* Questions by category */}
        {categories.map((cat) =>
          grouped[cat]?.length > 0 ? (
            <div key={cat} style={{ marginBottom: "36px" }}>
              {/* Category header */}
              <div style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "12px",
                paddingBottom: "12px",
                borderBottom: `1px solid ${categoryMeta[cat].border}`,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{
                    width: "8px", height: "8px", borderRadius: "50%",
                    background: categoryMeta[cat].color,
                    boxShadow: `0 0 8px ${categoryMeta[cat].color}`,
                    flexShrink: 0,
                  }} />
                  <h2 style={{
                    fontSize: "16px", fontWeight: 700,
                    color: "#f9fafb", letterSpacing: "-0.01em",
                  }}>
                    {cat}
                  </h2>
                </div>
                <span style={{
                  fontSize: "12px", fontWeight: 500,
                  color: "#52525b",
                  background: "#111114",
                  border: "1px solid #1f2937",
                  borderRadius: "20px",
                  padding: "3px 10px",
                }}>
                  {grouped[cat].length} questions
                </span>
              </div>

              {/* Question cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {grouped[cat].map((q, i) => (
                  <QuestionCard
                    key={i}
                    question={q}
                    index={i}
                    accentColor={categoryMeta[cat].color}
                    accentDim={categoryMeta[cat].dim}
                    accentBorder={categoryMeta[cat].border}
                  />
                ))}
              </div>
            </div>
          ) : null
        )}
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: "center",
        padding: "24px",
        borderTop: "1px solid #1f2937",
        position: "relative",
        zIndex: 1,
      }}>
        <p style={{ fontSize: "12px", color: "#3f3f46" }}>
          Powered by AI · Your data is never stored
        </p>
      </footer>
    </div>
  );
}