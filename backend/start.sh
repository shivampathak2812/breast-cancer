#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

echo "📦 Installing dependencies..."
pip install -r requirements.txt

echo ""
echo "🤖 Training model (first run only)..."
if [ ! -f ml/model.pkl ]; then
  python ml/train_model.py
else
  echo "   model.pkl already exists — skipping training."
fi

echo ""
echo "🚀 Starting FastAPI server on http://localhost:8000"
echo "   Swagger docs → http://localhost:8000/docs"
echo ""
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 2
