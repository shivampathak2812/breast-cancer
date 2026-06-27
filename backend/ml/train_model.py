"""
train_model.py  —  Run once to produce model.pkl, scaler.pkl, model_metadata.json
Usage:  python train_model.py
"""
import os, json, pickle
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split, cross_val_score, StratifiedKFold
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier, VotingClassifier
from sklearn.svm import SVC
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, roc_auc_score, classification_report

OUT_DIR = os.path.dirname(__file__)

# ── Data ──────────────────────────────────────────────────────────────────────
data = load_breast_cancer()
X, y = data.data, data.target
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s  = scaler.transform(X_test)

# ── Models ────────────────────────────────────────────────────────────────────
rf  = RandomForestClassifier(n_estimators=200, max_depth=10, random_state=42, n_jobs=-1)
svm = SVC(kernel="rbf", C=10, gamma="scale", probability=True, random_state=42)
lr  = LogisticRegression(C=1.0, max_iter=1000, random_state=42)

ensemble = VotingClassifier(
    estimators=[("rf", rf), ("svm", svm), ("lr", lr)],
    voting="soft",
)

ensemble.fit(X_train_s, y_train)

# ── Evaluate ──────────────────────────────────────────────────────────────────
y_pred = ensemble.predict(X_test_s)
y_proba = ensemble.predict_proba(X_test_s)[:, 1]

acc  = accuracy_score(y_test, y_pred)
auc  = roc_auc_score(y_test, y_proba)
cv   = cross_val_score(ensemble, scaler.transform(X), y,
                       cv=StratifiedKFold(10), scoring="accuracy")

print(f"\n{'='*50}")
print(f"  Accuracy  : {acc*100:.2f}%")
print(f"  AUC       : {auc:.4f}")
print(f"  10-Fold CV: {cv.mean()*100:.2f}% ± {cv.std()*100:.2f}%")
print(f"{'='*50}\n")
print(classification_report(y_test, y_pred, target_names=["Benign","Malignant"]))

# ── Save ──────────────────────────────────────────────────────────────────────
with open(os.path.join(OUT_DIR, "model.pkl"),  "wb") as f: pickle.dump(ensemble, f)
with open(os.path.join(OUT_DIR, "scaler.pkl"), "wb") as f: pickle.dump(scaler, f)

meta = {
    "accuracy": round(acc * 100, 2),
    "auc":      round(auc, 4),
    "cv_score": f"{cv.mean()*100:.2f}% ± {cv.std()*100:.2f}%",
    "features": list(data.feature_names),
    "classes":  list(data.target_names),
    "model":    "VotingClassifier (RF + SVM + LR)",
}
with open(os.path.join(OUT_DIR, "model_metadata.json"), "w") as f:
    json.dump(meta, f, indent=2)

print("✅ Saved: model.pkl  scaler.pkl  model_metadata.json")
