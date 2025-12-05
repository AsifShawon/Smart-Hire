# 📂 SmartHire - Complete Project Structure

```
Smart-Hire/
│
├── 📄 README.md                    # Main project documentation
├── 📄 SETUP_GUIDE.md              # Step-by-step installation guide
├── 📄 FEATURES.md                 # Detailed features overview
├── 📄 .gitignore                  # Git ignore rules
├── 📄 .env.example                # Environment variables template
├── 📄 .env.local                  # Local environment (created)
│
├── 📦 Frontend Configuration
│   ├── package.json               # Node dependencies & scripts
│   ├── tsconfig.json              # TypeScript configuration
│   ├── next.config.mjs            # Next.js configuration
│   ├── tailwind.config.ts         # TailwindCSS configuration
│   └── postcss.config.mjs         # PostCSS configuration
│
├── 🎨 Frontend Application
│   ├── app/
│   │   ├── layout.tsx             # Root layout (Sidebar + Navbar)
│   │   ├── page.tsx               # Home page (landing)
│   │   ├── globals.css            # Global styles & theme
│   │   │
│   │   ├── workers/
│   │   │   └── page.tsx           # Workers listing page
│   │   │
│   │   ├── jobs/
│   │   │   └── page.tsx           # Jobs listing page
│   │   │
│   │   └── match/
│   │       └── page.tsx           # AI matching interface
│   │
│   ├── components/
│   │   ├── index.ts               # Component exports
│   │   │
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx        # Navigation sidebar
│   │   │   └── Navbar.tsx         # Top navigation bar
│   │   │
│   │   ├── ui/                    # Shadcn UI Components
│   │   │   ├── button.tsx         # Button component
│   │   │   ├── card.tsx           # Card component
│   │   │   ├── input.tsx          # Input component
│   │   │   ├── select.tsx         # Select dropdown
│   │   │   ├── badge.tsx          # Badge component
│   │   │   └── skeleton.tsx       # Loading skeleton
│   │   │
│   │   ├── WorkerCard.tsx         # Worker profile card
│   │   ├── JobCard.tsx            # Job listing card
│   │   ├── MatchResultCard.tsx    # Match result display
│   │   └── SkillBadge.tsx         # Skill tag component
│   │
│   └── lib/
│       ├── api.ts                 # API client & types
│       └── utils.ts               # Utility functions (cn)
│
└── 🐍 Backend (smarthire-backend/)
    │
    ├── 📄 README.md               # Backend documentation
    ├── 📄 requirements.txt        # Python dependencies
    ├── 📄 .env.example            # Environment template
    ├── 📄 .gitignore             # Python gitignore
    │
    ├── 🚀 Core Application
    │   ├── main.py               # FastAPI application
    │   └── models.py             # Pydantic data models
    │
    ├── 🤖 AI Layer
    │   ├── ai/
    │   │   ├── embeddings.py     # Embedding generation (Gemini/Mock)
    │   │   ├── graph.py          # LangGraph-style pipeline
    │   │   └── skill_gap.py      # AI analysis & suggestions
    │   │
    │   └── utils/
    │       └── similarity.py     # Similarity algorithms
    │
    └── 💾 Data
        └── data/
            ├── workers.json      # 10 worker profiles
            └── jobs.json         # 12 job postings

```

---

## 📊 File Count Summary

### Frontend Files
- **Configuration**: 6 files
- **Pages**: 4 files (layout + 3 routes)
- **Components**: 13 files (6 UI + 4 custom + 3 layout)
- **Lib**: 2 files
- **Documentation**: 3 files
- **Total Frontend**: ~28 files

### Backend Files
- **Core**: 2 files (main.py, models.py)
- **AI Layer**: 4 files
- **Data**: 2 JSON files
- **Documentation**: 2 files
- **Total Backend**: ~10 files

### **Grand Total**: ~38 production files

---

## 🎯 Key Files Reference

### Must-Read Files
1. **README.md** - Project overview
2. **SETUP_GUIDE.md** - Installation instructions
3. **FEATURES.md** - Complete feature list

### Configuration Files
- **package.json** - Frontend dependencies
- **requirements.txt** - Backend dependencies
- **tailwind.config.ts** - Theme configuration
- **.env.local** - Environment variables

### Entry Points
- **Frontend**: `app/layout.tsx` → `app/page.tsx`
- **Backend**: `smarthire-backend/main.py`

### Core Logic
- **API Client**: `lib/api.ts`
- **Matching**: `ai/graph.py`
- **Embeddings**: `ai/embeddings.py`
- **Similarity**: `utils/similarity.py`

### Data Files
- **Workers**: `data/workers.json` (10 profiles)
- **Jobs**: `data/jobs.json` (12 positions)

---

## 🔧 Technology Stack by File

### Frontend
```
TypeScript/TSX Files:
- All .tsx files in app/ and components/
- Using React 18, Next.js 15

CSS/Styling:
- globals.css (Tailwind + custom)
- Inline Tailwind classes

Configuration:
- TypeScript (tsconfig.json)
- Next.js (next.config.mjs)
- Tailwind (tailwind.config.ts)
- PostCSS (postcss.config.mjs)
```

### Backend
```
Python Files:
- main.py (FastAPI routes)
- models.py (Pydantic schemas)
- ai/*.py (ML/AI logic)
- utils/*.py (Algorithms)

Data:
- JSON files (workers.json, jobs.json)

Dependencies:
- FastAPI, Uvicorn, Pydantic
- NumPy (numerical computing)
- google-generativeai (optional)
```

---

## 📁 File Purposes Quick Reference

| File | Purpose | Type |
|------|---------|------|
| `app/layout.tsx` | Root layout with sidebar/navbar | Page |
| `app/page.tsx` | Landing/home page | Page |
| `app/workers/page.tsx` | Workers listing | Page |
| `app/jobs/page.tsx` | Jobs listing | Page |
| `app/match/page.tsx` | AI matching interface | Page |
| `components/WorkerCard.tsx` | Worker profile display | Component |
| `components/JobCard.tsx` | Job listing display | Component |
| `components/MatchResultCard.tsx` | Match result display | Component |
| `components/layout/Sidebar.tsx` | Side navigation | Layout |
| `components/layout/Navbar.tsx` | Top navigation | Layout |
| `lib/api.ts` | API client wrapper | Library |
| `main.py` | FastAPI server | Backend |
| `ai/graph.py` | Matching pipeline | AI |
| `ai/embeddings.py` | Embedding generation | AI |
| `ai/skill_gap.py` | Skill analysis | AI |
| `utils/similarity.py` | Similarity algorithms | Utility |
| `data/workers.json` | Worker profiles | Data |
| `data/jobs.json` | Job postings | Data |

---

## 🚦 Quick Navigation

### Want to...

**Change UI styling?**
→ `app/globals.css` + `tailwind.config.ts`

**Add a new page?**
→ Create `app/new-page/page.tsx`

**Modify API endpoints?**
→ `smarthire-backend/main.py`

**Adjust matching algorithm?**
→ `ai/graph.py` + `utils/similarity.py`

**Add workers/jobs?**
→ `data/workers.json` or `data/jobs.json`

**Change AI behavior?**
→ `ai/skill_gap.py` or `ai/embeddings.py`

**Update components?**
→ `components/*` files

**Configure API URL?**
→ `.env.local`

---

**All files are production-ready and fully documented! 🎉**
