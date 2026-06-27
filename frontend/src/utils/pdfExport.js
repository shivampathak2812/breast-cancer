import { FEATURES } from "../features.js";

export function downloadPDF(result, values) {
  const isMalignant = result.prediction === "Malignant";
  const color = isMalignant ? "#dc2626" : "#16a34a";
  const riskColors = { Low: "#16a34a", Medium: "#d97706", High: "#dc2626" };
  const riskColor = riskColors[result.risk_level] || "#666";
  const now = new Date().toLocaleString();

  // Build feature rows HTML
  const featureRows = FEATURES.map((f) => `
    <tr>
      <td>${f.label}</td>
      <td>${f.group}</td>
      <td>${values[f.id] ?? "—"}</td>
    </tr>
  `).join("");

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>Breast Cancer Prediction Report</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #1a1a2e; padding: 40px; font-size: 13px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #1e3a8a; padding-bottom: 16px; margin-bottom: 24px; }
    .title { font-size: 22px; font-weight: 800; color: #1e3a8a; }
    .subtitle { font-size: 12px; color: #666; margin-top: 4px; }
    .meta { text-align: right; font-size: 11px; color: #666; }
    .result-box { background: #f8faff; border: 2px solid ${color}; border-radius: 10px; padding: 20px; margin-bottom: 24px; }
    .result-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
    .prediction { font-size: 32px; font-weight: 900; color: ${color}; }
    .risk-badge { background: ${riskColor}22; border: 2px solid ${riskColor}; border-radius: 20px; padding: 6px 18px; color: ${riskColor}; font-weight: 700; font-size: 14px; }
    .stats-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-top: 12px; }
    .stat-box { background: white; border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px; text-align: center; }
    .stat-label { font-size: 10px; color: #888; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px; }
    .stat-value { font-size: 20px; font-weight: 800; }
    .bar-wrap { background: #e5e7eb; border-radius: 4px; height: 8px; margin-top: 8px; }
    .bar-fill { height: 8px; border-radius: 4px; background: ${color}; width: ${result.confidence}%; }
    h2 { font-size: 15px; font-weight: 700; color: #1e3a8a; margin: 24px 0 10px; border-left: 4px solid #1e3a8a; padding-left: 10px; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; }
    thead { background: #1e3a8a; color: white; }
    thead th { padding: 8px 10px; text-align: left; }
    tbody tr:nth-child(even) { background: #f1f5f9; }
    tbody td { padding: 6px 10px; border-bottom: 1px solid #e5e7eb; }
    .disclaimer { background: #fef3c7; border: 1px solid #d97706; border-radius: 8px; padding: 12px 16px; margin-top: 24px; font-size: 11px; color: #92400e; line-height: 1.6; }
    .footer { text-align: center; margin-top: 24px; font-size: 10px; color: #aaa; border-top: 1px solid #e5e7eb; padding-top: 12px; }
    @media print { body { padding: 20px; } }
  </style>
</head>
<body>

  <!-- Header -->
  <div class="header">
    <div>
      <div class="title">🔬 Breast Cancer AI Prediction Report</div>
      <div class="subtitle">Wisconsin Breast Cancer Dataset · Ensemble Model (RF + SVM + LR)</div>
    </div>
    <div class="meta">
      <div><strong>Generated:</strong> ${now}</div>
      <div><strong>Model Accuracy:</strong> 98.25%</div>
      <div><strong>AUC Score:</strong> 0.9967</div>
    </div>
  </div>

  <!-- Result -->
  <div class="result-box">
    <div class="result-header">
      <div>
        <div style="font-size:11px;color:#888;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:4px">Diagnosis</div>
        <div class="prediction">${result.prediction}</div>
      </div>
      <div class="risk-badge">${result.risk_level} Risk</div>
    </div>

    <div style="font-size:11px;color:#666;margin-bottom:6px">Confidence: <strong>${result.confidence}%</strong></div>
    <div class="bar-wrap"><div class="bar-fill"></div></div>

    <div class="stats-grid" style="margin-top:16px">
      <div class="stat-box">
        <div class="stat-label">Confidence</div>
        <div class="stat-value" style="color:${color}">${result.confidence}%</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Benign Prob.</div>
        <div class="stat-value" style="color:#16a34a">${result.benign_probability}%</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Malignant Prob.</div>
        <div class="stat-value" style="color:#dc2626">${result.malignant_probability}%</div>
      </div>
    </div>
  </div>

  <!-- Feature values -->
  <h2>Input Feature Values</h2>
  <table>
    <thead>
      <tr><th>Feature</th><th>Group</th><th>Value</th></tr>
    </thead>
    <tbody>
      ${featureRows}
    </tbody>
  </table>

  <!-- Disclaimer -->
  <div class="disclaimer">
    ⚕️ <strong>Medical Disclaimer:</strong> This report is generated by an AI model for research and educational purposes only.
    It does not constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional
    for proper medical evaluation and diagnosis.
  </div>

  <div class="footer">
    Breast Cancer AI Predictor · Ensemble Model (Random Forest + SVM + Logistic Regression) · Wisconsin Breast Cancer Dataset (UCI)
  </div>

  <script>window.onload = () => { window.print(); }</script>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const win = window.open(url, "_blank");
  if (win) win.focus();
}
