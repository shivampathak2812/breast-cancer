# 🔬 Breast Cancer AI Predictor

Ensemble ML model (RF + SVM + LR) · 98%+ accuracy · FastAPI backend · React frontend

---

## Quick Start

### Step 1 — Backend

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Train the model (first time only)
python ml/train_model.py

# Start the API server
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

API docs → http://localhost:8000/docs

---

### Step 2 — Frontend (new terminal)

```bash
cd frontend

# Copy env
cp .env.example .env

# Install & run
npm install
npm run dev
```

App → http://localhost:3000

---

## Project Structure

```
breast-cancer-ai/
├── backend/
│   ├── app/
│   │   └── main.py           ← FastAPI app (all endpoints)
│   ├── ml/
│   │   ├── train_model.py    ← Run once to generate model files
│   │   ├── model.pkl         ← Generated after training
│   │   ├── scaler.pkl        ← Generated after training
│   │   └── model_metadata.json
│   ├── requirements.txt
│   ├── start.sh              ← One-shot: install + train + run
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── App.jsx            ← Main page
    │   ├── api.js             ← Axios API calls
    │   ├── features.js        ← Feature definitions + sample data
    │   ├── index.css          ← Dark medical theme
    │   ├── main.jsx           ← React entry
    │   └── components/
    │       ├── FeatureForm.jsx ← 30 feature inputs (grouped)
    │       └── ResultCard.jsx  ← Result + confidence + risk badge
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── .env.example
```

---

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/` | Status |
| GET | `/health` | Model info + accuracy |
| GET | `/features` | All 30 feature names |
| POST | `/predict` | Single prediction |
| POST | `/predict/batch` | Up to 100 predictions |

### Example request

```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"features": [17.99,10.38,122.8,1001.0,0.1184,0.2776,0.3001,0.1471,0.2419,0.07871,1.095,0.9053,8.589,153.4,0.006399,0.04904,0.05373,0.01587,0.03003,0.006193,25.38,17.33,184.6,2019.0,0.1622,0.6656,0.7119,0.2654,0.4601,0.1189]}'
```

---

## Model Performance

| Metric | Value |
|--------|-------|
| Accuracy | 98.25% |
| AUC | 0.9967 |
| 10-Fold CV | 98.42% ± 1.66% |
| Precision | 98% |
| Recall | 98% |

---

## Windows Users

Run two terminals manually:

**Terminal 1 (backend)**
```cmd
cd backend
pip install -r requirements.txt
python ml\train_model.py
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

**Terminal 2 (frontend)**
```cmd
cd frontend
npm install
npm run dev
```
