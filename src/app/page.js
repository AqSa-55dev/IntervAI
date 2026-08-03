"use client";
import { useState, useEffect } from "react";
import InputForm from "@/components/InputForm";
import PrepKit from "@/components/PrepKit";
import PrepKitSkeleton from "@/components/PrepKitSkeleton";

const SESSION_KEY = "intervai_prep_data";

export default function Home() {
  const [state, setState] = useState("input");
  const [prepData, setPrepData] = useState(null);
  const [error, setError] = useState(null);

  // On mount — restore results from this session if they exist
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      if (saved) {
        setPrepData(JSON.parse(saved));
        setState("results");
      }
    } catch {
      // sessionStorage unavailable — start fresh
    }
  }, []);

  const handleSubmit = async ({ resume, jobDescription }) => {
    setState("loading");
    setError(null);

    try {
      const res = await fetch("/api/prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, jobDescription }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setState("input");
        return;
      }

      // Save to sessionStorage so refresh doesn't lose results
      try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(data));
      } catch {
        // Storage full or unavailable — continue anyway
      }

      setPrepData(data);
      setState("results");
    } catch {
      setError("Network error — check your connection and try again.");
      setState("input");
    }
  };

  const handleReset = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {}
    setState("input");
    setPrepData(null);
    setError(null);
  };

  return (
    <main style={{ background: "#0a0a0c", minHeight: "100vh" }}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      {/* Input screen */}
      {state === "input" && (
        <div style={{ animation: "fadeIn 0.35s ease both" }}>
          {error && (
            <div style={{
              position: "fixed",
              top: "84px",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 200,
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.25)",
              borderRadius: "10px",
              padding: "12px 20px",
              fontSize: "13px",
              color: "#f87171",
              maxWidth: "480px",
              width: "calc(100% - 48px)",
            }}>
              {error}
            </div>
          )}
          <InputForm onSubmit={handleSubmit} loading={false} />
        </div>
      )}

      {/* Loading skeleton — shows while API call is in progress */}
      {state === "loading" && (
        <div style={{ animation: "fadeIn 0.2s ease both" }}>
          <PrepKitSkeleton />
        </div>
      )}

      {/* Results screen */}
      {state === "results" && prepData && (
        <div style={{ animation: "fadeIn 0.35s ease both" }}>
          <PrepKit data={prepData} onReset={handleReset} />
        </div>
      )}
    </main>
  );
}