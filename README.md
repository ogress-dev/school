# URL Guard Pro - Advanced URL Security

A React Native/Expo mobile application for advanced URL security scanning and threat detection powered by machine learning.

## Features

### Mobile App (Expo/React Native)
- **URL Security Scanning**: Scan URLs for potential security threats
- **Real-time Analysis**: Instant URL analysis with powerful security engines
- **Privacy First**: Your security and privacy are our top priority
- **Dark Mode Support**: Toggle between light and dark themes
- **Scan History**: View and manage your previous URL scans
- **Security Tips**: Learn about URL security best practices

### Backend (FastAPI)
- **ML-Powered Classification**: Uses trained models to classify URLs as:
  - Benign (Safe)
  - Phishing
  - Malware
  - Defacement
- **Feature Extraction**: Analyzes URL characteristics including:
  - URL length and structure
  - HTTPS usage
  - Suspicious characters and keywords
  - IP-based URLs
  - Multiple subdomains
- **Risk Assessment**: Provides confidence scores and risk factors
- **Security Recommendations**: Get actionable security advice
- **SQLite Database**: Stores scan history and results

## Screenshots

### Home Screen
- URL Guard Pro logo and branding
- Quick action buttons
- Security tips and important notes

### Scanner Screen
- Enter URL to scan
- View real-time classification results
- See confidence scores and risk factors
- Get security recommendations

### Settings Screen
- Dark mode toggle
- Privacy policy and terms of service
- App version and model information
- Support contact details

## Tech Stack

### Frontend
- **Framework**: React Native with Expo Router
- **Language**: TypeScript
- **Styling**: React Native StyleSheet
- **State Management**: React Context API

### Backend
- **Framework**: FastAPI (Python)
- **Database**: SQLite with SQLAlchemy ORM
- **ML Libraries**: scikit-learn, pandas, numpy
- **API Documentation**: Automatic OpenAPI/Swagger docs

## Installation

### Prerequisites
- Node.js (v16 or later)
- Python (v3.8 or later)
- Expo CLI (`npm install -g expo-cli`)

### Mobile App Setup
```bash
# Clone the repository
git clone https://github.com/ogress-dev/school.git
cd school

# Install dependencies
npm install

# Start the Expo development server
npx expo start
```

### Backend Setup
```bash
cd backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
bash start.sh
# or
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The backend API will be available at `http://localhost:8000`
API documentation: `http://localhost:8000/docs`

## Usage

1. **Start the backend server** (see Backend Setup above)
2. **Start the mobile app** (see Mobile App Setup above)
3. **Scan a URL**:
   - Navigate to the Scanner tab
   - Enter a URL in the input field
   - Tap "Start Security Scan"
   - View the classification results, risk factors, and recommendations
4. **View History**: Tap "History" to see previous scans
5. **Toggle Dark Mode**: Go to Settings and toggle the dark mode switch

## API Endpoints

### POST /api/scan
Scan a URL and get classification results
```bash
curl -X POST "https://schoolprojo-testproduction-1.onrender.com/api/scan" \
  -H "Content-Type: application/json" \
  -d '"https://example.com"'
```

### POST /api/scan/save
Scan a URL and save results to database
```bash
curl -X POST "https://schoolprojo-testproduction-1.onrender.com/api/scan/save" \
  -H "Content-Type: application/json" \
  -d '"https://example.com"'
```

### GET /api/scans
Get all saved scans
```bash
curl "https://schoolprojo-testproduction-1.onrender.com/api/scans"
```

### GET /api/scans/{scan_id}
Get detailed scan by ID
```bash
curl "https://schoolprojo-testproduction-1.onrender.com/api/scans/{scan_id}"
```

### GET /api/statistics
Get classification statistics
```bash
curl "https://schoolprojo-testproduction-1.onrender.com/api/statistics"
```

### DELETE /api/scans/{scan_id}
Delete a scan by ID
```bash
curl -X DELETE "https://schoolprojo-testproduction-1.onrender.com/api/scans/{scan_id}"
```

## Backend Architecture

### Project Structure
```
backend/
├── main.py              # FastAPI application entry point
├── models.py            # Pydantic schemas for API
├── database.py          # SQLAlchemy models and database setup
├── model_loader.py     # ML model loader with fallback
├── classifier.py        # URL classification logic
├── routers/
│   ├── __init__.py
│   └── scans.py       # API route handlers
├── trained_models/      # Directory for trained ML models
├── requirements.txt     # Python dependencies
└── start.sh           # Startup script
```

### ML Model Integration

The backend uses a **fallback architecture**:
1. First attempts to load trained ML models from `trained_models/` directory
2. Falls back to rule-based classification if models aren't available
3. Place your trained models as:
   - `trained_models/tfidf_vectorizer.pkl`
   - `trained_models/logistic_classifier.pkl`
   - `trained_models/label_encoder.pkl`

## Model Information

- **Model Version**: URL Guard Pro v3.2.1
- **Classification Types**: Benign, Phishing, Malware, Defacement
- **Features Analyzed**:
  - URL length
  - HTTPS presence
  - Suspicious characters
  - IP address usage
  - Subdomain count
  - Port specifications
  - Keyword detection
  - Character n-grams (ML)

## Configuration

### Frontend
- Update `API_URL` in `app/(tabs)/scanner.tsx` to match your backend URL
- Production: `https://schoolprojo-testproduction-1.onrender.com`
- Development: `http://localhost:8000`

### Backend
- Update CORS settings in `backend/main.py` for production
- Configure database URL in `backend/database.py`
- Place trained models in `backend/trained_models/`

## Privacy Policy

We do not store or share your scanned URLs. All scans are processed securely and privately.

## Terms of Service

Use responsibly for security purposes only.

## Support

For help and support, contact: ogressmurathimi@gmail.com

## About

- **App Version**: 1.0.0
- **Model Version**: URL Guard Pro v3.2.1
- **Powered by**: URL Guardian

## License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Professional URL Security for Everyone**
