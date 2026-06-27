import os
import json
import pickle
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional
import uvicorn

# ── App ──────────────────────────────────────────────────────────────────────
app = FastAPI(
    title="Breast Cancer Prediction API",
    description="ML-powered breast cancer classification (Benign / Malignant)",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Model loading ─────────────────────────────────────────────────────────────
BASE_DIR = os.path.dirname(os.path.dirname(__file__))  # backend/
MODEL_PATH = os.path.join(BASE_DIR, "ml", "model.pkl")
SCALER_PATH = os.path.join(BASE_DIR, "ml", "scaler.pkl")
META_PATH = os.path.join(BASE_DIR, "ml", "model_metadata.json")

model = None
scaler = None
metadata = {}

@app.on_event("startup")
def load_model():
    global model, scaler, metadata
    try:
        with open(MODEL_PATH, "rb") as f:
            model = pickle.load(f)
        with open(SCALER_PATH, "rb") as f:
            scaler = pickle.load(f)
        with open(META_PATH, "r") as f:
            metadata = json.load(f)
        print("✅ Model loaded successfully")
    except FileNotFoundError as e:
        print(f"⚠️  Model files not found: {e}. Run train_model.py first.")

# ── Schemas ───────────────────────────────────────────────────────────────────
FEATURE_NAMES = [
    "mean_radius","mean_texture","mean_perimeter","mean_area","mean_smoothness",
    "mean_compactness","mean_concavity","mean_concave_points","mean_symmetry","mean_fractal_dimension",
    "radius_se","texture_se","perimeter_se","area_se","smoothness_se",
    "compactness_se","concavity_se","concave_points_se","symmetry_se","fractal_dimension_se",
    "worst_radius","worst_texture","worst_perimeter","worst_area","worst_smoothness",
    "worst_compactness","worst_concavity","worst_concave_points","worst_symmetry","worst_fractal_dimension",
]

class PredictRequest(BaseModel):
    features: List[float] = Field(..., min_items=30, max_items=30,
                                  description="30 numeric features in order")

class BatchPredictRequest(BaseModel):
    samples: List[List[float]] = Field(..., description="List of samples (each 30 features)")

class PredictResponse(BaseModel):
    prediction: str
    confidence: float
    malignant_probability: float
    benign_probability: float
    risk_level: str

# ── Helpers ───────────────────────────────────────────────────────────────────
def run_prediction(features: List[float]) -> PredictResponse:
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded. Run train_model.py first.")
    arr = np.array(features).reshape(1, -1)
    arr_scaled = scaler.transform(arr)
    pred = model.predict(arr_scaled)[0]
    proba = model.predict_proba(arr_scaled)[0]
    label = "Malignant" if pred == 1 else "Benign"
    confidence = float(proba[pred])
    mal_prob = float(proba[1])
    if mal_prob >= 0.75:
        risk = "High"
    elif mal_prob >= 0.40:
        risk = "Medium"
    else:
        risk = "Low"
    return PredictResponse(
        prediction=label,
        confidence=round(confidence * 100, 2),
        malignant_probability=round(mal_prob * 100, 2),
        benign_probability=round(float(proba[0]) * 100, 2),
        risk_level=risk,
    )

# ── Routes ────────────────────────────────────────────────────────────────────
@app.get("/")
def root():
    return {"status": "ok", "message": "Breast Cancer Prediction API", "version": "1.0.0"}

@app.get("/health")
def health():
    return {
        "status": "healthy" if model is not None else "degraded",
        "model_loaded": model is not None,
        "accuracy": metadata.get("accuracy"),
        "auc": metadata.get("auc"),
        "cv_score": metadata.get("cv_score"),
    }

@app.get("/features")
def features():
    return {"count": len(FEATURE_NAMES), "features": FEATURE_NAMES}

@app.post("/predict", response_model=PredictResponse)
def predict(body: PredictRequest):
    return run_prediction(body.features)

@app.post("/predict/batch")
def predict_batch(body: BatchPredictRequest):
    if len(body.samples) > 100:
        raise HTTPException(status_code=400, detail="Max 100 samples per batch")
    results = [run_prediction(s).dict() for s in body.samples]
    return {"count": len(results), "results": results}

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=False)
