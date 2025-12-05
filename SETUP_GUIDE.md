# 🚀 SmartHire - Complete Setup Guide

## Step-by-Step Installation & Running

### ✅ Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js 18+ (`node --version`)
- ✅ Python 3.10+ (`python --version`)
- ✅ npm or yarn (`npm --version`)
- ✅ pip (`pip --version`)

---

## 📦 Part 1: Frontend Setup (Next.js)

### 1. Install Frontend Dependencies

```bash
# Make sure you're in the project root
cd /media/run/Shawon1/Nextjs/Smart-Hire

# Install all npm packages
npm install
```

This will install:
- Next.js 15
- React 18
- TailwindCSS
- Shadcn UI components
- TypeScript
- Lucide icons

### 2. Create Environment File

```bash
# Copy example env file
cp .env.example .env.local

# Edit if needed (default should work)
# NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Run Frontend Development Server

```bash
npm run dev
```

✅ Frontend should now be running at: **http://localhost:3000**

You'll see errors about API until backend is running - that's normal!

---

## 🐍 Part 2: Backend Setup (FastAPI)

### 1. Navigate to Backend Folder

```bash
# Open a NEW terminal tab/window
cd /media/run/Shawon1/Nextjs/Smart-Hire/smarthire-backend
```

### 2. (Recommended) Create Virtual Environment

```bash
# Create virtual environment
python -m venv venv

# Activate it
# On Linux/Mac:
source venv/bin/activate

# On Windows:
# venv\Scripts\activate
```

### 3. Install Backend Dependencies

```bash
pip install -r requirements.txt
```

This installs:
- FastAPI
- Uvicorn (ASGI server)
- Pydantic (data validation)
- NumPy (numerical computing)
- google-generativeai (optional AI)

### 4. (Optional) Configure Gemini AI

If you want real AI features:

```bash
# Get API key from: https://makersuite.google.com/app/apikey

# Set environment variable
export GEMINI_API_KEY="your-key-here"

# Or create .env file
echo "GEMINI_API_KEY=your-key-here" > .env
```

**Note:** Without API key, system uses intelligent mock responses - perfect for development!

### 5. Run Backend Server

```bash
# Run with auto-reload for development
uvicorn main:app --reload

# Or for production
# uvicorn main:app --host 0.0.0.0 --port 8000
```

✅ Backend should now be running at: **http://localhost:8000**

---

## 🎉 Part 3: Verify Everything Works

### 1. Check Backend Health

Open browser to:
- **API Root**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs (Interactive Swagger UI)
- **Alternative Docs**: http://localhost:8000/redoc

You should see:
```json
{
  "message": "SmartHire API is running",
  "version": "1.0.0",
  "workers": 10,
  "jobs": 12
}
```

### 2. Test API Endpoints

In the browser or with curl:

```bash
# Get all workers
curl http://localhost:8000/workers

# Get all jobs
curl http://localhost:8000/jobs

# Test matching
curl -X POST http://localhost:8000/match \
  -H "Content-Type: application/json" \
  -d '{"worker_id": "w1", "top_k": 5}'
```

### 3. Open Frontend

Navigate to: **http://localhost:3000**

You should see:
- 🏠 Dark-themed landing page
- 🎨 SmartHire logo and navigation
- 📱 Three feature cards (Workers, Jobs, AI Matching)

### 4. Test Frontend Features

**Test Workers Page:**
1. Click "Workers" in sidebar
2. Should see 10 worker cards
3. Each card shows name, title, skills, experience

**Test Jobs Page:**
1. Click "Jobs" in sidebar  
2. Should see 12 job cards
3. Each card shows company, title, requirements

**Test AI Matching:**
1. Click "AI Match" in sidebar
2. Select "Find Jobs for Worker" or "Find Workers for Job"
3. Choose a worker/job from dropdown
4. Click "Find Matches"
5. See AI-powered results with:
   - Match scores (percentage)
   - Missing skills
   - AI explanations

---

## 🐛 Troubleshooting

### Frontend Issues

**Problem:** "Cannot find module 'next'"
```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**Problem:** "NEXT_PUBLIC_API_URL is not defined"
```bash
# Solution: Create .env.local file
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
```

**Problem:** TypeScript errors
```bash
# Solution: These are warnings only, app will still run
# They appear because npm install needs to complete
```

### Backend Issues

**Problem:** "No module named 'fastapi'"
```bash
# Solution: Install requirements
pip install -r requirements.txt
```

**Problem:** "Address already in use"
```bash
# Solution: Kill process on port 8000
# Linux/Mac:
lsof -ti:8000 | xargs kill -9

# Or use different port:
uvicorn main:app --reload --port 8001
```

**Problem:** "Cannot find data/workers.json"
```bash
# Solution: Make sure you're in backend directory
cd smarthire-backend
uvicorn main:app --reload
```

### CORS Issues

**Problem:** "CORS policy blocked"

This shouldn't happen as CORS is configured for localhost:3000, but if it does:

```python
# In smarthire-backend/main.py, add your frontend URL:
allow_origins=[
    "http://localhost:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3000"  # Add this
]
```

---

## 📁 Project Structure

```
Smart-Hire/
│
├── Frontend (Next.js 15)
│   ├── app/                    # Pages (App Router)
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   ├── globals.css        # Global styles
│   │   ├── workers/page.tsx   # Workers page
│   │   ├── jobs/page.tsx      # Jobs page
│   │   └── match/page.tsx     # AI matching page
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx    # Side navigation
│   │   │   └── Navbar.tsx     # Top navigation
│   │   ├── ui/                # Shadcn components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── badge.tsx
│   │   │   └── skeleton.tsx
│   │   ├── WorkerCard.tsx     # Worker profile card
│   │   ├── JobCard.tsx        # Job listing card
│   │   ├── MatchResultCard.tsx # Match result card
│   │   └── SkillBadge.tsx     # Skill tag
│   │
│   ├── lib/
│   │   ├── api.ts             # API client
│   │   └── utils.ts           # Utilities
│   │
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── next.config.mjs
│
└── smarthire-backend/         # FastAPI Backend
    ├── main.py               # Main application
    ├── models.py             # Pydantic models
    ├── requirements.txt      # Python dependencies
    │
    ├── ai/
    │   ├── embeddings.py     # Generate embeddings
    │   ├── graph.py          # LangGraph pipeline
    │   └── skill_gap.py      # AI analysis
    │
    ├── utils/
    │   └── similarity.py     # Similarity algorithms
    │
    └── data/
        ├── workers.json      # 10 worker profiles
        └── jobs.json         # 12 job postings
```

---

## 🎯 Quick Commands Reference

### Frontend Commands
```bash
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run linter
```

### Backend Commands
```bash
pip install -r requirements.txt     # Install dependencies
uvicorn main:app --reload           # Start dev server
uvicorn main:app --host 0.0.0.0    # Start production server
python main.py                      # Alternative way to start
```

---

## 🚀 You're Ready!

Both servers running? Great! You now have:

✅ Modern Next.js 15 frontend with dark theme  
✅ FastAPI backend with AI capabilities  
✅ Worker and job management  
✅ AI-powered matching system  
✅ Skill gap analysis  
✅ Profile analysis  

**Next Steps:**
1. Explore the UI at http://localhost:3000
2. Try the API at http://localhost:8000/docs
3. Test AI matching features
4. Customize the design and add features!

**Happy coding! 🎉**
