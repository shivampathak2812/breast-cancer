import React from "react";
import { FEATURES } from "../features.js";

export default function CSVHistory({ history, onClose }) {
  const downloadCSV = () => {
    if (history.length === 0) return;

    // Build header
    const featureCols = FEATURES.map((f) => f.label);
    const headers = [
      "ID", "Timestamp", "Prediction", "Confidence (%)",
      "Benign Prob (%)", "Malignant Prob (%)", "Risk Level",
      ...featureCols,
    ];

    // Build rows
    const rows = history.map((entry) => [
      entry.id,
      entry.timestamp,
      entry.prediction,
      entry.confidence,
      entry.benign_probability,
      entry.malignant_probability,
      entry.risk_level,
      ...FEATURES.map((f) => entry.features?.[f.id] ?? ""),
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((v) => `"${v}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `predictions_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius)",
      padding: "20px",
      marginBottom: "20px",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h2 style={{ fontSize: "1rem", fontWeight: 700 }}>📋 Prediction History</h2>
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={downloadCSV}
            disabled={history.length === 0}
            style={{
              background: "#163020", color: "#22c55e",
              border: "1px solid #22c55e",
              padding: "7px 16px", fontSize: "0.82rem",
            }}
          >
            ⬇️ Download CSV ({history.length} rows)
          </button>
          <button
            onClick={onClose}
            style={{
              background: "var(--surface2)", color: "var(--muted)",
              border: "1px solid var(--border)",
              padding: "7px 14px", fontSize: "0.82rem",
            }}
          >
            ✕ Close
          </button>
        </div>
      </div>

      {history.length === 0 ? (
        <p style={{ color: "var(--muted)", fontSize: "0.85rem", textAlign: "center", padding: "20px" }}>
          No predictions yet. Make a prediction to see history here.
        </p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem" }}>
            <thead>
              <tr style={{ background: "var(--surface2)" }}>
                {["#", "Time", "Prediction", "Confidence", "Benign", "Malignant", "Risk"].map((h) => (
                  <th key={h} style={{
                    padding: "8px 12px", textAlign: "left",
                    color: "var(--muted)", fontWeight: 600,
                    borderBottom: "1px solid var(--border)",
                    whiteSpace: "nowrap",
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {history.map((entry, i) => {
                const isMal = entry.prediction === "Malignant";
                const riskColors = { Low: "#22c55e", Medium: "#f59e0b", High: "#ef4444" };
                return (
                  <tr key={entry.id} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 12px", color: "var(--muted)" }}>{history.length - i}</td>
                    <td style={{ padding: "8px 12px", whiteSpace: "nowrap", color: "var(--muted)" }}>{entry.timestamp}</td>
                    <td style={{ padding: "8px 12px", fontWeight: 700, color: isMal ? "#ef4444" : "#22c55e" }}>
                      {entry.prediction}
                    </td>
                    <td style={{ padding: "8px 12px" }}>{entry.confidence}%</td>
                    <td style={{ padding: "8px 12px", color: "#22c55e" }}>{entry.benign_probability}%</td>
                    <td style={{ padding: "8px 12px", color: "#ef4444" }}>{entry.malignant_probability}%</td>
                    <td style={{ padding: "8px 12px" }}>
                      <span style={{
                        background: (riskColors[entry.risk_level] || "#666") + "22",
                        color: riskColors[entry.risk_level] || "#666",
                        border: `1px solid ${riskColors[entry.risk_level] || "#666"}`,
                        borderRadius: "12px", padding: "2px 10px",
                        fontSize: "0.75rem", fontWeight: 700,
                      }}>
                        {entry.risk_level}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "12px" }}>
        * CSV download includes all 30 feature values for each prediction.
      </p>
    </div>
  );
}
