"use client";
import { useState } from "react";

export default function QuestionCard({ question, index, accentColor, accentDim, accentBorder }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);

  return (
    <div
      onClick={() => setOpen(!open)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: open ? "#111114" : hover ? "#0f0f12" : "#111114",
        border: `1px solid ${open ? accentBorder : hover ? "#27272a" : "#1f2937"}`,
        borderRadius: "10px",
        cursor: "pointer",
        transition: "border-color 0.25s ease, background 0.25s ease",
        animation: `fadeUp 0.45s cubic-bezier(0.16,1,0.3,1) ${index * 0.04}s both`,
        overflow: "hidden",
      }}
    >
      {/* Question row */}
      <div style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "14px",
        padding: "16px 18px",
      }}>
        <span style={{
          flexShrink: 0,
          width: "22px",
          height: "22px",
          borderRadius: "6px",
          background: open ? accentDim : "rgba(255,255,255,0.04)",
          border: `1px solid ${open ? accentBorder : "#27272a"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "11px",
          fontWeight: 700,
          color: open ? accentColor : "#6b7280",
          transition: "all 0.25s ease",
          marginTop: "1px",
        }}>
          {String(index + 1).padStart(2, "0")}
        </span>

        <p style={{
          flex: 1,
          fontSize: "14.5px",
          lineHeight: 1.55,
          color: "#f9fafb",
          fontWeight: 500,
        }}>
          {question.question}
        </p>

        <span style={{
          flexShrink: 0,
          fontSize: "16px",
          color: open ? accentColor : "#3f3f46",
          transform: open ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform 0.3s ease, color 0.25s ease",
          marginTop: "2px",
          lineHeight: 1,
        }}>
          ↓
        </span>
      </div>

      {/* Expanded content */}
      {open && (
        <div style={{
          padding: "0 18px 18px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          animation: "fadeIn 0.3s ease both",
        }}>
          {/* Divider */}
          <div style={{ height: "1px", background: "#1f2937", marginBottom: "4px" }} />

          {/* Assessment */}
          <div style={{
            background: "#0a0a0c",
            border: "1px solid #1f2937",
            borderRadius: "8px",
            padding: "14px",
          }}>
            <p style={{
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#52525b",
              marginBottom: "8px",
            }}>
              What they&apos;re assessing
            </p>
            <p style={{
              fontSize: "13.5px",
              lineHeight: 1.65,
              color: "#9ca3af",
            }}>
              {question.assessment}
            </p>
          </div>

          {/* Angle */}
          <div style={{
            background: accentDim,
            border: `1px solid ${accentBorder}`,
            borderRadius: "8px",
            padding: "14px",
          }}>
            <p style={{
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: accentColor,
              marginBottom: "8px",
            }}>
              Your angle
            </p>
            <p style={{
              fontSize: "13.5px",
              lineHeight: 1.65,
              color: "#e5e7eb",
            }}>
              {question.angle}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}