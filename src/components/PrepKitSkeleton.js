export default function PrepKitSkeleton() {
    return (
      <div style={{
        minHeight: "100vh",
        background: "#0a0a0c",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}>
        <style>{`
          @keyframes shimmer {
            0% { background-position: -600px 0; }
            100% { background-position: 600px 0; }
          }
          .skeleton-block {
            background: linear-gradient(
              90deg,
              #111114 0px,
              #1a1a1f 150px,
              #111114 300px
            );
            background-size: 600px 100%;
            animation: shimmer 1.6s ease-in-out infinite;
            border-radius: 6px;
          }
          @media (prefers-reduced-motion: reduce) {
            .skeleton-block { animation: none !important; background: #111114; }
          }
        `}</style>
  
        {/* Fixed header skeleton */}
        <header style={{
          position: "fixed", top: 0, left: 0, right: 0,
          height: "72px",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "0 40px",
          borderBottom: "1px solid #1f2937",
          background: "rgba(10,10,12,0.88)",
          backdropFilter: "blur(16px)",
          zIndex: 100,
        }}>
          <div className="skeleton-block" style={{ width: "100px", height: "22px" }} />
        </header>
  
        {/* Content skeleton */}
        <main style={{
          maxWidth: "720px",
          margin: "0 auto",
          padding: "100px 40px 64px",
        }}>
          {/* Summary card skeleton */}
          <div style={{
            background: "#111114",
            border: "1px solid #1f2937",
            borderRadius: "12px",
            padding: "24px",
            marginBottom: "32px",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <div className="skeleton-block" style={{ width: "16px", height: "16px", borderRadius: "50%" }} />
              <div className="skeleton-block" style={{ width: "160px", height: "10px" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div className="skeleton-block" style={{ width: "100%", height: "14px" }} />
              <div className="skeleton-block" style={{ width: "92%", height: "14px" }} />
              <div className="skeleton-block" style={{ width: "97%", height: "14px" }} />
              <div className="skeleton-block" style={{ width: "75%", height: "14px" }} />
            </div>
          </div>
  
          {/* Category skeletons — three groups */}
          {["Technical", "Behavioral", "Role-Specific"].map((cat, ci) => (
            <div key={cat} style={{ marginBottom: "36px" }}>
              {/* Category header */}
              <div style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "12px",
                paddingBottom: "12px",
                borderBottom: "1px solid #1f2937",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div className="skeleton-block" style={{ width: "8px", height: "8px", borderRadius: "50%" }} />
                  <div className="skeleton-block" style={{ width: `${70 + ci * 20}px`, height: "16px" }} />
                </div>
                <div className="skeleton-block" style={{ width: "80px", height: "24px", borderRadius: "20px" }} />
              </div>
  
              {/* Question card skeletons */}
              {Array.from({ length: ci === 0 ? 4 : ci === 1 ? 3 : 2 }).map((_, i) => (
                <div key={i} style={{
                  background: "#111114",
                  border: "1px solid #1f2937",
                  borderRadius: "10px",
                  padding: "16px 18px",
                  marginBottom: "8px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "14px",
                }}>
                  <div className="skeleton-block" style={{
                    width: "22px", height: "22px",
                    borderRadius: "6px", flexShrink: 0,
                  }} />
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                    <div className="skeleton-block" style={{ width: "100%", height: "13px" }} />
                    <div className="skeleton-block" style={{ width: `${65 + (i * 7) % 25}%`, height: "13px" }} />
                  </div>
                  <div className="skeleton-block" style={{ width: "14px", height: "14px", borderRadius: "3px", flexShrink: 0 }} />
                </div>
              ))}
            </div>
          ))}
        </main>
      </div>
    );
  }