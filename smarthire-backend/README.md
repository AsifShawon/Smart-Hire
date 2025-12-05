# SmartHire Backend

FastAPI backend for the SmartHire AI-powered talent matching platform.

## Features

- **RESTful API** with FastAPI
- **AI-Powered Matching** using embeddings and cosine similarity
- **Skill Gap Analysis** with learning recommendations
- **Profile Analysis** for workers
- **Gemini API Integration** (optional) with mock fallback
- **LangGraph-style Pipeline** for structured AI workflows

## Installation

```bash
# Install dependencies
pip install -r requirements.txt
```

## Configuration

### Optional: Gemini API

To enable real AI-powered analysis, set your Gemini API key:

```bash
export GEMINI_API_KEY="your-api-key-here"
```

If no API key is provided, the system will use intelligent mock responses.

## Running the Server

```bash
# Development
uvicorn main:app --reload

# Production
uvicorn main:app --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

## API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### Workers
- `GET /workers` - List all workers
- `GET /workers/{id}` - Get worker by ID

### Jobs
- `GET /jobs` - List all jobs
- `GET /jobs/{id}` - Get job by ID

### Matching
- `POST /match` - Find matches
  - Send `{"worker_id": "w1", "top_k": 5}` to find jobs for worker
  - Send `{"job_id": "j1", "top_k": 5}` to find workers for job

### AI Features
- `POST /ai/skill-gap` - Analyze skill gap
  ```json
  {
    "worker_id": "w1",
    "job_id": "j1"
  }
  ```

- `POST /ai/profile-analysis` - Analyze worker profile
  ```json
  {
    "worker_id": "w1"
  }
  ```

## Project Structure

```
smarthire-backend/
├── main.py              # FastAPI application
├── models.py            # Pydantic models
├── requirements.txt     # Python dependencies
├── data/
│   ├── workers.json     # Worker profiles
│   └── jobs.json        # Job postings
├── ai/
│   ├── embeddings.py    # Embedding generation
│   ├── graph.py         # LangGraph-style pipeline
│   └── skill_gap.py     # AI analysis
└── utils/
    └── similarity.py    # Similarity algorithms
```

## Architecture

### Matching Pipeline (LangGraph-style)

1. **Input** → Worker or Job
2. **Embedding** → Generate vector representation
3. **Compare** → Calculate similarity with all candidates
4. **Rank** → Sort by similarity score
5. **Enrich** → Add skill gap analysis
6. **Output** → Return top matches

### Similarity Algorithms

- **Cosine Similarity** for embedding comparisons
- **Jaccard Similarity** for skill set matching

### AI Integration

- **Gemini API** for intelligent analysis (optional)
- **Mock Fallback** for development without API key
- **Deterministic Embeddings** for consistent results

## Example Usage

```python
import requests

# Get all workers
response = requests.get("http://localhost:8000/workers")
workers = response.json()

# Find jobs for a worker
response = requests.post(
    "http://localhost:8000/match",
    json={"worker_id": "w1", "top_k": 5}
)
matches = response.json()

# Analyze skill gap
response = requests.post(
    "http://localhost:8000/ai/skill-gap",
    json={"worker_id": "w1", "job_id": "j1"}
)
analysis = response.json()
```
