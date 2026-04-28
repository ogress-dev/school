# URL Guard Pro Backend

FastAPI backend for URL scanning and classification using machine learning models.

## Features

- **ML-Powered URL Classification**: Classifies URLs into 4 categories:
  - `benign` - Safe URLs
  - `phishing` - Phishing attempts
  - `malware` - Malware distribution
  - `defacement` - Website defacement

- **Comprehensive Analysis**:
  - Feature extraction (URL structure, keywords, patterns)
  - Risk score calculation
  - Risk factor identification
  - Security recommendations

- **Database Integration**: SQLite database for storing scan history
- **Fallback Mode**: Rule-based classification when ML models aren't available
- **Automatic API Docs**: Swagger UI at `/docs`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/scan` | Scan URL and get classification |
| POST | `/api/scan/save` | Scan and save to database |
| GET | `/api/scans` | Get all saved scans |
| GET | `/api/scans/{id}` | Get detailed scan by ID |
| GET | `/api/statistics` | Get classification stats |
| DELETE | `/api/scans/{id}` | Delete a scan |

## Quick Start

```bash
# Install dependencies
pip install -r requirements.txt

# Start server
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Or use the startup script
bash start.py
```

## Model Integration

Place your trained models in `trained_models/`:
- `tfidf_vectorizer.pkl`
- `logistic_classifier.pkl`
- `label_encoder.pkl`

If models aren't available, the system uses rule-based fallback classification.

## Original Source

This backend is based on the [schoolprojo-testproduction](https://github.com/ogress-dev/schoolprojo-testproduction) repository.

## API Documentation

Visit `http://localhost:8000/docs` for interactive API documentation (Swagger UI).

**Production API**: `https://schoolprojo-testproduction-1.onrender.com/docs`

---

Part of the **URL Guard Pro** mobile application.
