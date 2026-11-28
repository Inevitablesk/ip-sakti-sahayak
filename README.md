# IP-SAKTI Sahayak

**A Multilingual, Source-Cited AI Assistant for Intellectual Property & Regulatory Guidance in Ayurveda & Indian Agriculture**  
*SIH26045 · Ministry of AYUSH · Lovely Professional University (B.Tech CSE Data Science Capstone)*

## Project Structure

- `data/mvp_docs/` — Downloaded MVP legal & international reference documents:
  1. The Patents Act, 1970
  2. Geographical Indications of Goods (Registration and Protection) Act, 1999
  3. The Biological Diversity Act, 2002
  4. WIPO Traditional Knowledge Portal Overview
  5. WTO TRIPS Agreement
- `data/processed/legal_chunks.json` — Parsed and section-indexed corpus chunks for fast citation-grounded retrieval.
- `backend/` — FastAPI server (`main.py`), downloader (`download_mvp_docs.py`), and corpus indexer (`ingest_docs.py`).
- `frontend/` — React + Vite + Tailwind CSS web application styled with an earthy Indian agriculture, crops, and Ayurveda aesthetic.

## Running Locally

### 1. Backend (FastAPI)
```powershell
pip install -r backend\requirements.txt
python backend\ingest_docs.py
uvicorn backend.main:app --reload --port 8000
```

### 2. Frontend (React + Vite)
```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. The frontend proxies `/api/*` requests to `http://127.0.0.1:8000` and also retains an offline edge fallback mode if run standalone.
