"use client";
import { useState } from "react";

const MAX = 8000;

const S = {
  page: {
    minHeight: "100vh",
    background: "#0a0a0c",
    display: "flex",
    flexDirection: "column",
    fontFamily: "'Inter', system-ui, sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  blob: (top, left, right, bottom, color) => ({
    position: "fixed",
    width: "560px",
    height: "560px",
    borderRadius: "9999px",
    background: color,
    opacity: 0.045,
    filter: "blur(130px)",
    pointerEvents: "none",
    zIndex: 0,
    ...(top !== null && { top }),
    ...(left !== null && { left }),
    ...(right !== null && { right }),
    ...(bottom !== null && { bottom }),
  }),
  dotGrid: {
    position: "fixed",
    inset: 0,
    pointerEvents: "none",
    zIndex: 0,
    backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
    backgroundSize: "28px 28px",
    opacity: 0.022,
  },
  header: {
    position: "fixed",
    top: 0, left: 0, right: 0,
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
  },
  logo: {
    fontSize: "18px",
    fontWeight: 700,
    letterSpacing: "-0.01em",
  },
  logoAI: {
    color: "#6366f1",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "28px",
  },
  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#1f2937",
    border: "1px solid #374151",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: 600,
    color: "#e5e7eb",
    flexShrink: 0,
  },
  main: {
    flex: 1,
    paddingTop: "72px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "72px 24px 48px",
    position: "relative",
    zIndex: 1,
  },
  content: {
    width: "100%",
    maxWidth: "640px",
    display: "flex",
    flexDirection: "column",
    gap: "28px",
    animation: "fadeUp 0.5s cubic-bezier(0.16,1,0.3,1) both",
  },
  hero: {
    textAlign: "center",
    paddingTop: "44px",
  },
  h2: {
    fontSize: "32px",
    fontWeight: 700,
    color: "#f9fafb",
    letterSpacing: "-0.022em",
    lineHeight: 1.2,
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "15px",
    color: "#6b7280",
    lineHeight: 1.6,
  },
  card: {
    background: "#111114",
    border: "1px solid #1f2937",
    borderRadius: "12px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  badge: (bg, color) => ({
    width: "22px",
    height: "22px",
    borderRadius: "6px",
    background: bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: 700,
    color: color,
    flexShrink: 0,
  }),
  cardLabel: {
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#e5e7eb",
  },
  textareaWrap: {
    position: "relative",
  },
  charCount: {
    position: "absolute",
    bottom: "10px",
    right: "12px",
    fontSize: "11px",
    color: "#3f3f46",
    pointerEvents: "none",
    transition: "opacity 0.3s ease",
  },
  ctaRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
  },
  ctaTime: {
    fontSize: "13px",
    color: "#52525b",
  },
  stepperWrap: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    maxWidth: "220px",
    margin: "0 auto",
    width: "100%",
  },
  footer: {
    padding: "24px",
    textAlign: "center",
    position: "relative",
    zIndex: 1,
    borderTop: "1px solid #1f2937",
    marginTop: "auto",
  },
  footerText: {
    fontSize: "12px",
    color: "#3f3f46",
  },
};

function Spinner() {
  return (
    <span style={{
      display: "inline-block",
      width: "14px", height: "14px",
      border: "2px solid rgba(255,255,255,0.2)",
      borderTopColor: "#fff",
      borderRadius: "50%",
      animation: "spin 0.65s linear infinite",
      flexShrink: 0,
    }} />
  );
}

function StepDot({ active, label }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
      <div style={{
        width: "8px", height: "8px", borderRadius: "50%",
        background: active ? "#6366f1" : "#27272a",
        boxShadow: active ? "0 0 8px rgba(99,102,241,0.7)" : "none",
        transition: "all 0.3s ease",
      }} />
      <span style={{
        fontSize: "11px",
        color: active ? "#6366f1" : "#3f3f46",
        transition: "color 0.3s ease",
        fontWeight: 500,
      }}>
        {label}
      </span>
    </div>
  );
}

function StepLine() {
  return (
    <div style={{
      flex: 1, height: "1px",
      background: "#1f2937",
      marginBottom: "16px",
      alignSelf: "flex-start",
      marginTop: "4px",
    }} />
  );
}

function Textarea({ value, onChange, onFocus, onBlur, placeholder, focused }) {
  return (
    <div style={S.textareaWrap}>
      <textarea
        style={{
          width: "100%",
          minHeight: "168px",
          background: "#0a0a0c",
          border: `1px solid ${focused ? "#4f46e5" : "#27272a"}`,
          borderRadius: "8px",
          padding: "12px 14px",
          fontSize: "13.5px",
          lineHeight: 1.65,
          color: "#f9fafb",
          fontFamily: "inherit",
          resize: "vertical",
          boxShadow: focused
            ? "inset 0 1px 2px rgba(0,0,0,0.3), 0 0 0 3px rgba(79,70,229,0.1)"
            : "inset 0 1px 2px rgba(0,0,0,0.3)",
          transition: "border-color 0.25s ease, box-shadow 0.25s ease",
        }}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
      />
      <style>{`.ta-placeholder::placeholder{color:#3f3f46}`}</style>
      <span style={{
        ...S.charCount,
        opacity: value.length > 0 ? 1 : 0,
      }}>
        {value.length.toLocaleString()}/{MAX.toLocaleString()}
      </span>
    </div>
  );
}

export default function InputForm({ onSubmit, loading }) {
  const [resume, setResume] = useState("");
  const [jd, setJd] = useState("");
  const [focused, setFocused] = useState(null);
  const [step, setStep] = useState(0);

  const canSubmit = resume.trim().length > 50 && jd.trim().length > 50 && !loading;

  const [btnHover, setBtnHover] = useState(false);

  return (
    <div style={S.page}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        textarea::placeholder { color: #3f3f46; }
        @media (max-width: 768px) {
          .interv-nav { display: none !important; }
          .interv-main { padding: 72px 24px 40px !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0ms !important;
            transition-duration: 0ms !important;
          }
        }
      `}</style>

      {/* Ambient blobs */}
      <div style={S.blob("-10%", null, "-5%", null, "#3b82f6")} />
      <div style={S.blob(null, "-5%", null, "-10%", "#6366f1")} />
      {/* Dot grid */}
      <div style={S.dotGrid} />

      {/* Header */}
      <header style={S.header}>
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
      </header>

      {/* Main */}
      <main className="interv-main" style={S.main}>
        <div style={S.content}>

          {/* Hero */}
          <div style={S.hero}>
            <h2 style={S.h2}>Prepare for your interview</h2>
            <p style={S.subtitle}>
              Submit your resume and job description.
              We&apos;ll build a personalized prep kit.
            </p>
          </div>

          {/* Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Card 1 */}
            <div style={S.card}>
              <div style={S.cardHeader}>
                <span style={S.badge("#1e1b4b", "#818cf8")}>1</span>
                <span style={S.cardLabel}>Your Resume</span>
              </div>
              <Textarea
                value={resume}
                onChange={(e) => setResume(e.target.value.slice(0, MAX))}
                onFocus={() => { setFocused("resume"); setStep(0); }}
                onBlur={() => setFocused(null)}
                placeholder="Paste your full resume — experience, skills, education..."
                focused={focused === "resume"}
              />
            </div>

            {/* Card 2 */}
            <div style={S.card}>
              <div style={S.cardHeader}>
                <span style={S.badge("#2e1065", "#a78bfa")}>2</span>
                <span style={S.cardLabel}>Job Description</span>
              </div>
              <Textarea
                value={jd}
                onChange={(e) => setJd(e.target.value.slice(0, MAX))}
                onFocus={() => { setFocused("jd"); setStep(1); }}
                onBlur={() => setFocused(null)}
                placeholder="Paste the full job posting — responsibilities, requirements..."
                focused={focused === "jd"}
              />
            </div>
          </div>

          {/* CTA */}
          <div style={S.ctaRow}>
            <button
              onClick={() => onSubmit({ resume, jobDescription: jd })}
              disabled={!canSubmit}
              onMouseEnter={() => setBtnHover(true)}
              onMouseLeave={() => setBtnHover(false)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                width: "200px",
                height: "44px",
                borderRadius: "22px",
                border: "none",
                cursor: canSubmit ? "pointer" : "not-allowed",
                fontFamily: "inherit",
                fontSize: "14px",
                fontWeight: 600,
                color: "#fff",
                background: canSubmit
                  ? "linear-gradient(180deg, #3b82f6 0%, #4f46e5 100%)"
                  : "rgba(255,255,255,0.06)",
                boxShadow: canSubmit && btnHover
                  ? "0 0 32px rgba(99,102,241,0.35)"
                  : canSubmit
                  ? "0 0 20px rgba(99,102,241,0.15)"
                  : "none",
                opacity: canSubmit ? 1 : 0.45,
                transition: "box-shadow 0.3s ease, filter 0.3s ease, opacity 0.3s ease",
                filter: canSubmit && btnHover ? "brightness(1.08)" : "none",
              }}
            >
              {loading ? (
                <>
                  <Spinner />
                  <span>Analyzing…</span>
                </>
              ) : (
                <>
                  <span>Generate Prep Kit</span>
                  <span style={{
                    display: "inline-block",
                    transition: "transform 0.3s ease",
                    transform: btnHover && canSubmit ? "translateX(4px)" : "translateX(0)",
                  }}>→</span>
                </>
              )}
            </button>
            <span style={S.ctaTime}>~10 seconds</span>
          </div>

          {/* Stepper */}
          <div style={S.stepperWrap}>
            <StepDot active={step >= 0} label="Upload" />
            <StepLine />
            <StepDot active={step >= 1} label="Analyze" />
            <StepLine />
            <StepDot active={false} label="Results" />
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer style={S.footer}>
        <p style={S.footerText}>We don't store, share, or train on your data.</p>
      </footer>
    </div>
  );
}