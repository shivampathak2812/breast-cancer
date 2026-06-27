import React from "react";

const RISK_COLOR = { Low: "#22c55e", Medium: "#f59e0b", High: "#ef4444" };

export default function ResultCard({ result, error, onDownloadPDF }) {
  if (error) {
    return (
      <div style={{
        background: "#2a1515", border: "1px solid #ef4444",
        borderRadius: "var(--radius)", padding: "20px", color: "#ef4444",
        fontWeight: 600, marginTop: "20px",
      }}>
        ❌ {error}
      </div>
    );
  }

  if (!result) return null;

  const isMalignant = result.prediction === "Malignant";
  const riskColor = RISK_COLOR[result.risk_level] || "#8892a4";

  return (
    <div style={{
      background: "var(--surface)",
      border: `2px solid ${isMalignant ? "#ef4444" : "#22c55e"}`,
      borderRadius: "var(--radius)",
      padding: "24px",
      marginTop: "20px",
    }}>
      {/* Header row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
        <div>
          <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Prediction
          </div>
          <div style={{ fontSize: "2rem", fontWeight: 800, color: isMalignant ? "#ef4444" : "#22c55e" }}>
            {result.prediction}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "10px" }}>
          <div style={{
            background: riskColor + "22", border: `1px solid ${riskColor}`,
            borderRadius: "20px", padding: "6px 16px",
            color: riskColor, fontWeight: 700, fontSize: "0.85rem",
          }}>
            {result.risk_level} Risk
          </div>
          {/* PDF Download button */}
          <button
            onClick={onDownloadPDF}
            style={{
              background: "#1e2a4a", color: "#4f7ef8",
              border: "1px solid #4f7ef8",
              padding: "7px 16px", fontSize: "0.82rem",
              borderRadius: "8px",
            }}
          >
            📄 Download PDF Report
          </button>
        </div>
      </div>

      {/* Confidence bar */}
      <div style={{ marginBottom: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
          <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>Confidence</span>
          <span style={{ fontSize: "0.82rem", fontWeight: 700 }}>{result.confidence}%</span>
        </div>
        <div style={{ background: "var(--bg)", borderRadius: "6px", height: "10px", overflow: "hidden" }}>
          <div style={{
            width: `${result.confidence}%`, height: "100%",
            background: isMalignant ? "#ef4444" : "#22c55e",
            borderRadius: "6px", transition: "width 0.5s ease",
          }} />
        </div>
      </div>

      {/* Probabilities */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
        {[
          { label: "Benign",    value: result.benign_probability,    color: "#22c55e" },
          { label: "Malignant", value: result.malignant_probability, color: "#ef4444" },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: "var(--surface2)", borderRadius: "8px", padding: "12px", textAlign: "center" }}>
            <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: "4px" }}>{label}</div>
            <div style={{ fontSize: "1.5rem", fontWeight: 800, color }}>{value}%</div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div style={{
        background: "#1a1d27", borderRadius: "8px", padding: "12px",
        fontSize: "0.75rem", color: "var(--muted)", lineHeight: 1.5,
      }}>
        ⚕️ <strong>Medical Disclaimer:</strong> This tool is for research purposes only and does not
        constitute medical advice. Always consult a qualified healthcare professional for diagnosis and treatment.
      </div>
    </div>
  );
}
