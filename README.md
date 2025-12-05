# SmartHire - AI-Powered Talent Matching Platform

A modern, full-stack HR SaaS application that uses AI to intelligently match workers with job opportunities. Built with Next.js 15, FastAPI, and Gemini AI.

![SmartHire](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-009688?style=flat-square&logo=fastapi)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat-square&logo=python)

## ✨ Features

### Frontend (Next.js 15)
- 🎨 **Dark Sleek UI** - Modern dashboard with glassmorphism effects
- 🎯 **Shadcn UI Components** - Beautiful, accessible component library
- 📱 **Responsive Design** - Works seamlessly on all devices
- ⚡ **App Router** - Latest Next.js routing with server components
- 🎭 **TailwindCSS** - Utility-first styling with custom theme

### Backend (FastAPI)
- 🚀 **High Performance** - Async FastAPI endpoints
- 🤖 **AI Matching** - Intelligent worker-job matching using embeddings
- 🧠 **Gemini Integration** - Optional Gemini AI for advanced analysis
- 📊 **Skill Gap Analysis** - Identify missing skills with learning paths
- 🔄 **LangGraph Pipeline** - Structured AI workflow processing

### AI Capabilities
- **Semantic Matching** - Cosine similarity on embeddings
- **Skill Analysis** - Jaccard similarity for skill sets
- **Learning Recommendations** - Personalized skill development plans
- **Profile Analysis** - Strengths, weaknesses, and career suggestions

## 🏗️ Architecture

```
SmartHire/
├── Frontend (Next.js 15)
│   ├── app/                    # App Router pages
│   │   ├── page.tsx           # Home page
│   │   ├── workers/           # Workers listing
│   │   ├── jobs/              # Jobs listing
│   │   └── match/             # AI matching interface
│   ├── components/            # React components
│   │   ├── layout/           # Sidebar, Navbar
│   │   ├── ui/               # Shadcn components
│   │   ├── WorkerCard.tsx
│   │   ├── JobCard.tsx
│   │   └── MatchResultCard.tsx
│   └── lib/
│       ├── api.ts            # API client wrapper
│       └── utils.ts          # Utilities
│
└── Backend (FastAPI)
    ├── main.py               # FastAPI app
    ├── models.py             # Pydantic models
    ├── ai/
    │   ├── embeddings.py     # Gemini/Mock embeddings
    │   ├── graph.py          # LangGraph pipeline
    │   └── skill_gap.py      # AI analysis
    ├── utils/
    │   └── similarity.py     # Similarity algorithms
    └── data/
        ├── workers.json      # 10 worker profiles
        └── jobs.json         # 12 job postings
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Python 3.10+
- npm or yarn

### Frontend Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup

```bash
# Navigate to backend
cd smarthire-backend

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`

### Optional: Enable Gemini AI

For real AI-powered analysis:

```bash
export GEMINI_API_KEY="your-gemini-api-key"
```

Without an API key, the system uses intelligent mock responses.

## 📸 Screenshots

### Dashboard
Modern dark-themed landing page with quick access to all features.

### Workers Page
Browse worker profiles with skills, experience, and locations.

### Jobs Page
Explore job opportunities with detailed requirements.

### AI Matching
Select a worker or job and find intelligent matches with:
- Similarity scores
- Missing skills
- AI explanations
- Learning recommendations

## 🎨 Design System

### Color Palette
- **Background**: `zinc-950` (#09090B)
- **Cards**: `zinc-900/50` with backdrop blur
- **Primary Accent**: `cyan-500` (#06B6D4)
- **Secondary Accent**: `blue-500` (#3B82F6)
- **Text**: `zinc-200` (#E4E4E7)
- **Borders**: `zinc-800` (#27272A)

### Components
- **Cards**: Rounded (2xl), glass effect, subtle shadows
- **Buttons**: Gradient backgrounds, smooth hover transitions
- **Badges**: Skill pills with category-based colors
- **Inputs**: Dark backgrounds, cyan focus rings

## 🔧 API Endpoints

### Workers
```
GET    /workers           # List all workers
GET    /workers/{id}      # Get worker by ID
```

### Jobs
```
GET    /jobs              # List all jobs
GET    /jobs/{id}         # Get job by ID
```

### Matching
```
POST   /match             # Find matches
Body: {"worker_id": "w1", "top_k": 5}  # Jobs for worker
Body: {"job_id": "j1", "top_k": 5}     # Workers for job
```

### AI Features
```
POST   /ai/skill-gap      # Analyze skill gap
Body: {"worker_id": "w1", "job_id": "j1"}

POST   /ai/profile-analysis  # Analyze profile
Body: {"worker_id": "w1"}
```

## 🧪 Technology Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5
- **Styling**: TailwindCSS 3.4
- **UI Library**: Shadcn UI
- **Icons**: Lucide React
- **State**: React Hooks

### Backend
- **Framework**: FastAPI 0.109
- **Language**: Python 3.10+
- **AI**: Google Gemini (optional)
- **Data**: NumPy, JSON
- **Validation**: Pydantic

## 📊 Matching Algorithm

1. **Embedding Generation**
   - Convert worker/job profiles to vector embeddings
   - Uses Gemini API or deterministic mock

2. **Similarity Calculation**
   - Cosine similarity for semantic matching
   - Jaccard similarity for skill sets

3. **Ranking**
   - Sort by similarity score
   - Filter top K matches

4. **Enrichment**
   - Calculate missing skills
   - Generate AI explanations
   - Provide learning suggestions

## 🤝 Contributing

This is a prototype. To extend:

1. Add authentication (JWT, OAuth)
2. Implement database (PostgreSQL, MongoDB)
3. Add real-time features (WebSockets)
4. Expand AI capabilities
5. Add more filters and search
6. Implement chat/messaging

## 📝 License

MIT License - feel free to use for learning and commercial projects.

## 🙏 Acknowledgments

- Shadcn UI for beautiful components
- FastAPI for amazing DX
- Google Gemini for AI capabilities
- Next.js team for the best React framework

---

**Built with ❤️ by a Senior Full-Stack Engineer**

For questions or feedback, feel free to reach out!
