import React, { useState, useEffect, useCallback } from "react";
import { checkHealth, predict } from "./api.js";
import { FEATURES, SAMPLE_BENIGN, SAMPLE_MALIGNANT } from "./features.js";
import FeatureForm from "./components/FeatureForm.jsx";
import ResultCard from "./components/ResultCard.jsx";
import CSVHistory from "./components/CSVHistory.jsx";
import { downloadPDF } from "./utils/pdfExport.js";

const emptyValues = () =>
  Object.fromEntries(FEATURES.map((f) => [f.id, ""]));

export default function App() {
  const [values, setValues]     = useState(emptyValues);
  const [result, setResult]     = useState(null);
  const [error, setError]       = useState(null);
  const [loading, setLoading]   = useState(false);
  const [apiOk, setApiOk]       = useState(null);
  const [modelAcc, setModelAcc] = useState(null);
  const [history, setHistory]   = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    checkHealth()
      .then((data) => { setApiOk(data.model_loaded); setModelAcc(data.accuracy); })
      .catch(() => setApiOk(false));
  }, []);

  const handleChange = useCallback((id, val) => {
    setValues((prev) => ({ ...prev, [id]: val }));
    setResult(null);
    setError(null);
  }, []);

  const loadSample = (type) => {
    const vals = type === "benign" ? SAMPLE_BENIGN : SAMPLE_MALIGNANT;
    const next = {};
    FEATURES.forEach((f, i) => { next[f.id] = vals[i]; });
    setValues(next);
    setResult(null);
    setError(null);
  };

  const handleSubmit = async () => {
    const featureValues = FEATURES.map((f) => parseFloat(values[f.id]));
    if (featureValues.some(isNaN)) {
      setError("Please fill in all 30 features before predicting.");
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await predict(featureValues);
      setResult(data);
      // Save to history
      const entry = {
        id: Date.now(),
        timestamp: new Date().toLocaleString(),
        ...data,
        features: { ...values },
      };
      setHistory((prev) => [entry, ...prev]);
    } catch (err) {
      setError(err?.response?.data?.detail || "API error — is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    if (result) downloadPDF(result, values);
  };

  const filled = Object.values(values).filter((v) => v !== "").length;

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "24px 16px" }}>

      {/* Header */}
      <div style={{ marginBottom: "28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <h1 style={{ fontSize: "1.6rem", fontWeight: 800 }}>
            🔬 Breast Cancer AI Predictor
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* History toggle */}
            <button
              onClick={() => setShowHistory((p) => !p)}
              style={{
                background: showHistory ? "var(--accent)" : "var(--surface2)",
                color: showHistory ? "#fff" : "var(--muted)",
                border: "1px solid var(--border)",
                padding: "6px 14px", fontSize: "0.82rem",
              }}
            >
              📋 History ({history.length})
            </button>
            {/* API dot */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.8rem", color: "var(--muted)" }}>
              <span style={{
                width: 10, height: 10, borderRadius: "50%",
                background: apiOk === null ? "#f59e0b" : apiOk ? "#22c55e" : "#ef4444",
                display: "inline-block",
              }} />
              {apiOk === null ? "Connecting..." : apiOk ? `API Online${modelAcc ? ` · ${modelAcc}% acc` : ""}` : "API Offline"}
            </div>
          </div>
        </div>
        <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
          Enter 30 cell-nucleus features from a fine needle aspirate (FNA) biopsy to classify as Benign or Malignant.
        </p>
      </div>

      {/* CSV History Panel */}
      {showHistory && (
        <CSVHistory history={history} onClose={() => setShowHistory(false)} />
      )}

      {/* Sample buttons */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
        <button onClick={() => loadSample("benign")}
          style={{ background: "#16302b", color: "#22c55e", border: "1px solid #22c55e" }}>
          ✅ Load Benign Sample
        </button>
        <button onClick={() => loadSample("malignant")}
          style={{ background: "#2a1515", color: "#ef4444", border: "1px solid #ef4444" }}>
          ⚠️ Load Malignant Sample
        </button>
        <button onClick={() => { setValues(emptyValues()); setResult(null); setError(null); }}
          style={{ background: "var(--surface2)", color: "var(--muted)", border: "1px solid var(--border)" }}>
          🗑 Clear
        </button>
      </div>

      {/* Feature form */}
      <FeatureForm values={values} onChange={handleChange} />

      {/* Predict button */}
      <button
        onClick={handleSubmit}
        disabled={loading || filled < 30}
        style={{
          width: "100%", marginTop: "8px", padding: "14px",
          background: filled === 30 ? "var(--accent)" : "var(--surface2)",
          color: filled === 30 ? "#fff" : "var(--muted)",
          fontSize: "1rem", borderRadius: "var(--radius)",
        }}
      >
        {loading ? "Predicting..." : filled < 30 ? `Fill ${30 - filled} more field(s)` : "🔮 Predict"}
      </button>

      {/* Result + PDF button */}
      <ResultCard result={result} error={error} onDownloadPDF={handleDownloadPDF} />

      {/* Footer */}
      <p style={{ textAlign: "center", color: "var(--muted)", fontSize: "0.75rem", marginTop: "32px" }}>
        Model: Ensemble (RF + SVM + LR) · Dataset: Wisconsin Breast Cancer (UCI)
      </p>
    </div>
  );
}
