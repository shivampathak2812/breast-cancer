import React from "react";
import { FEATURES, GROUPS } from "../features.js";

const styles = {
  section: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "20px",
    marginBottom: "16px",
  },
  sectionTitle: {
    fontSize: "0.75rem",
    fontWeight: 700,
    letterSpacing: "0.1em",
    color: "var(--accent)",
    textTransform: "uppercase",
    marginBottom: "14px",
    paddingBottom: "8px",
    borderBottom: "1px solid var(--border)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "12px",
  },
  field: { display: "flex", flexDirection: "column", gap: "4px" },
  label: { fontSize: "0.78rem", color: "var(--muted)", fontWeight: 500 },
};

export default function FeatureForm({ values, onChange }) {
  const filled = Object.values(values).filter((v) => v !== "").length;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
        <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
          Fill all 30 features
        </span>
        <span style={{
          fontSize: "0.85rem", fontWeight: 700,
          color: filled === 30 ? "var(--success)" : "var(--accent)",
        }}>
          {filled} / 30
        </span>
      </div>

      {GROUPS.map((group) => {
        const groupFeatures = FEATURES.filter((f) => f.group === group);
        return (
          <div key={group} style={styles.section}>
            <div style={styles.sectionTitle}>{group === "SE" ? "Standard Error" : group}</div>
            <div style={styles.grid}>
              {groupFeatures.map((feat) => (
                <div key={feat.id} style={styles.field}>
                  <label style={styles.label}>{feat.label}</label>
                  <input
                    type="number"
                    min={feat.min}
                    max={feat.max}
                    step={feat.step}
                    value={values[feat.id] ?? ""}
                    onChange={(e) => onChange(feat.id, e.target.value)}
                    placeholder={`${feat.min} – ${feat.max}`}
                  />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
