# SmartHire User-Based System - Complete Setup Guide

## 🎉 What's Been Built

SmartHire has been transformed from an admin-based prototype into a complete user-based platform with:
- **Job Seekers**: Can create profiles, browse jobs, get AI recommendations, and track applications
- **Recruiters**: Can post jobs, manage listings, view applicants, and get AI-powered candidate analysis
- **Administrators**: System-wide management with user, job, and application oversight
- **AI Integration**: Gemini API for intelligent matching and analysis (with mock fallbacks)
- **Live Search**: Real-time filtering across all dashboards
- **Dummy Authentication**: Simple login/signup system for prototyping

## 📂 Project Structure

```
Smart-Hire/
├── app/                          # Next.js App Router pages
│   ├── signup/page.tsx          # User signup with type selection
│   ├── login/page.tsx           # User login
│   ├── dashboard/
│   │   ├── admin/               # Admin Dashboard
│   │   │   ├── page.tsx         # System overview & stats
│   │   │   ├── users/page.tsx   # User management with live search
│   │   │   ├── jobs/page.tsx    # Job oversight with live search
│   │   │   └── applications/page.tsx # Application monitoring with live search
│   │   ├── seeker/              # Job Seeker Dashboard
│   │   │   ├── page.tsx         # Main dashboard with stats & recommendations
│   │   │   ├── profile/page.tsx # Edit profile & qualifications
│   │   │   ├── jobs/page.tsx    # Browse jobs with AI matching & live search
│   │   │   └── applications/page.tsx # Track applications
│   │   └── recruiter/           # Recruiter Dashboard
│   │       ├── page.tsx         # Main dashboard with job stats
│   │       ├── post-job/page.tsx # Post new job form
│   │       ├── jobs/page.tsx    # Manage job postings
│   │       └── applicants/[jobId]/page.tsx # View applicants with AI analysis
│   ├── workers/page.tsx         # Legacy: Browse workers
│   ├── jobs/page.tsx            # Legacy: Browse jobs
│   ├── match/page.tsx           # Legacy: AI matching interface
│   └── page.tsx                 # Landing page with CTA
├── lib/
│   └── api.ts                   # Complete API wrapper with all endpoints
├── components/
│   ├── ui/                      # Shadcn UI components
│   └── layout/                  # Sidebar, Navbar
└── smarthire-backend/
    ├── main.py                  # FastAPI with 25+ endpoints
    ├── models.py                # Pydantic models for users, jobs, applications
    ├── ai/
    │   ├── embeddings.py        # Text embeddings
    │   ├── skill_gap.py         # Skill analysis
    │   ├── graph.py             # Matching pipeline
    │   └── recruiter_analysis.py # Candidate analysis
    └── data/                    # JSON storage
        ├── users.json           # User accounts
        ├── profiles.json        # Job seeker profiles
        ├── recruiter_jobs.json  # Recruiter-posted jobs
        ├── applications.json    # Job applications
        ├── workers.json         # Legacy workers
        └── jobs.json            # Legacy jobs
```

## 🚀 Getting Started

### 1. Backend Setup

```bash
cd smarthire-backend

# Install dependencies
pip install -r requirements.txt

# Add your Gemini API key (optional - has mock fallback)
echo "GEMINI_API_KEY=your_key_here" > .env

# Start the server
python main.py
```

Backend will run at: `http://localhost:8000`

### 2. Frontend Setup

```bash
# From project root
npm install

# Start development server
npm run dev
```

Frontend will run at: `http://localhost:3000`

## 🎯 Testing the Application

### As a Job Seeker:

1. **Sign Up**
   - Visit `http://localhost:3000`
   - Click "Get Started"
   - Select "Job Seeker" card
   - Fill in name, email, password
   - You'll be redirected to the Job Seeker dashboard

2. **Complete Profile**
   - Click "Edit Profile" or go to Profile section
   - Add your professional title (e.g., "Full Stack Developer")
   - Add skills (e.g., "React", "Node.js", "Python")
   - Add years of experience
   - Add location, education, bio
   - Click "Save Changes"

3. **Browse Jobs**
   - Click "Browse Jobs"
   - Toggle "AI Matches" to see personalized recommendations
   - Search by keywords, title, company, location, or skills
   - View job details including required skills and salary
   - Click "Apply Now" to submit application

4. **Track Applications**
   - Click "My Applications"
   - Filter by status: Pending, Reviewed, Accepted, Rejected
   - View match scores and application history

### As a Recruiter:

1. **Sign Up**
   - Visit `http://localhost:3000`
   - Click "Get Started"
   - Select "Recruiter" card
   - Fill in company name, email, password
   - You'll be redirected to the Recruiter dashboard

2. **Post a Job**
   - Click "Post New Job"
   - Fill in job details:
     - Title (e.g., "Senior React Developer")
     - Location (e.g., "San Francisco, CA" or "Remote")
     - Experience required (years)
     - Salary range (optional)
   - Add required skills (e.g., "React", "TypeScript", "Node.js")
   - Write job description
   - Click "Post Job"

3. **Manage Jobs**
   - Click "Manage Jobs"
   - View all active and closed jobs
   - See applicant counts for each job
   - Toggle job status (Active ↔ Closed)
   - Click "View Applicants" to see candidates

4. **Review Applicants**
   - From a job, click "View Applicants"
   - See candidate profiles with:
     - Match score
     - Skills, experience, education
     - Bio and contact info
   - Click "Analyze with AI" to get:
     - Detailed match analysis
     - Strengths and concerns
     - Recommendation (hire/not hire)
     - Estimated value to company
   - Update application status:
     - Mark as Reviewed
     - Accept
     - Reject

## �️ Admin Workflow

**Note**: Admin user is pre-configured. Use these credentials to access the admin dashboard.

**Admin Credentials:**
- Email: `admin@admin.com`
- Password: `admin123`

### Admin Features:

1. **System Overview**
   - View total users (job seekers, recruiters, admins)
   - Monitor job statistics (total, active)
   - Track application metrics
   - Recent activity feed across the platform

2. **User Management** (`/dashboard/admin/users`)
   - View all platform users
   - Search users in real-time by name, email, or user type
   - See user registration dates
   - Access user details
   - Monitor user type distribution

3. **Job Management** (`/dashboard/admin/jobs`)
   - Oversee all job postings
   - Search jobs by title, company, location, or skills
   - View job status (active, inactive, closed)
   - Monitor job posting dates
   - Access job details and descriptions

4. **Application Management** (`/dashboard/admin/applications`)
   - Monitor all applications across the platform
   - Search by job, company, applicant, or status
   - View application statuses (pending, reviewed, accepted, rejected)
   - Track match scores
   - Access detailed application information

5. **Live Search Functionality**
   - Real-time filtering as you type
   - Multi-field search capabilities
   - Instant result updates
   - Clear search with one click

**For complete admin documentation, see [ADMIN_GUIDE.md](./ADMIN_GUIDE.md)**

## �🔧 API Endpoints Overview

### Authentication
- `POST /auth/signup` - Create user account
- `POST /auth/login` - Login user
- `GET /auth/me/{user_id}` - Get user info

### Job Seeker
- `GET /job-seeker/profile/{user_id}` - Get profile
- `PUT /job-seeker/profile/{user_id}` - Update profile
- `GET /job-seeker/jobs` - Browse all jobs
- `POST /job-seeker/recommendations` - Get AI job recommendations
- `POST /job-seeker/apply?user_id={id}` - Apply to job
- `GET /job-seeker/applications/{user_id}` - Get applications

### Recruiter
- `POST /recruiter/jobs/{recruiter_id}` - Post job
- `GET /recruiter/jobs/{recruiter_id}` - Get recruiter's jobs
- `PUT /recruiter/jobs/{job_id}` - Update job
- `GET /recruiter/applicants/{job_id}` - Get job applicants
- `POST /recruiter/analyze-candidate` - AI candidate analysis
- `PUT /recruiter/application-status` - Update application status

### Legacy (Backward Compatible)
- `GET /workers` - Get all workers
- `GET /jobs` - Get all jobs
- `POST /match` - Find matches

## 🤖 AI Features

### For Job Seekers:
1. **Job Recommendations** - AI analyzes your profile and recommends matching jobs
2. **Match Scores** - See how well you match each job (0-100%)
3. **Personalized Reasons** - Understand why each job is recommended

### For Recruiters:
1. **Candidate Analysis** - AI evaluates each applicant against job requirements
2. **Match Scoring** - Automatic skill and experience matching
3. **Strengths & Concerns** - Detailed breakdown of candidate fit
4. **Hiring Recommendations** - AI suggests whether to hire or not
5. **Value Estimation** - Projected value of candidate to company

## 🎨 UI Features

- **Dark Theme**: Professional zinc/graphite color scheme
- **Glassmorphism**: Modern frosted glass effects
- **Responsive**: Works on desktop, tablet, and mobile
- **Loading States**: Smooth animations during data fetching
- **Empty States**: Helpful messages when no data exists
- **Status Badges**: Color-coded application statuses
- **Interactive Cards**: Hover effects and transitions
- **Email Notifications Toggle**: Bell icon (Coming Soon feature)

## 📊 Data Storage

Currently using JSON files for simplicity:
- `users.json` - User accounts (job seekers and recruiters)
- `profiles.json` - Job seeker profiles
- `recruiter_jobs.json` - Jobs posted by recruiters
- `applications.json` - Job applications
- `workers.json` - Legacy worker data
- `jobs.json` - Legacy job data

**Note**: In production, replace with a proper database (PostgreSQL, MongoDB, etc.)

## 🔐 Authentication

**Dummy/Mock System**:
- No real password hashing (for prototype only)
- User data stored in localStorage
- No session management
- No JWT tokens

**For Production**: Implement proper authentication:
- Password hashing (bcrypt)
- JWT tokens
- Secure session management
- OAuth integration (Google, LinkedIn)

## 🌐 Environment Variables

### Backend (.env)
```bash
GEMINI_API_KEY=your_gemini_api_key_here  # Optional - has mock fallback
```

### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_URL=http://localhost:8000  # Backend URL
```

## 🚧 Coming Soon / Future Enhancements

1. **Email Notifications** - UI toggles are in place, needs backend integration
2. **Real Authentication** - Replace dummy auth with secure system
3. **Database** - Move from JSON files to proper database
4. **File Uploads** - Resume upload for job seekers
5. **Advanced Filters** - More job search filters (salary, remote/on-site, etc.)
6. **Messaging System** - Direct communication between recruiters and candidates
7. **Interview Scheduling** - Built-in calendar for interviews
8. **Analytics Dashboard** - Detailed insights for recruiters
9. **Profile Pictures** - Avatar uploads
10. **Company Pages** - Dedicated pages for recruiting companies

## 🐛 Known Limitations

1. **Dummy Auth**: No real security - for demo purposes only
2. **JSON Storage**: Not suitable for production - use a database
3. **No File Uploads**: Resume URLs are text fields only
4. **Basic Validation**: Minimal form validation on frontend
5. **No Pagination**: All data loaded at once - add pagination for large datasets
6. **Mock AI Fallback**: If Gemini API fails, uses deterministic mock data

## 📝 Testing Checklist

- [ ] Sign up as Job Seeker
- [ ] Complete Job Seeker profile
- [ ] Browse jobs and view AI recommendations
- [ ] Apply to a job
- [ ] Track application status
- [ ] Sign up as Recruiter
- [ ] Post a new job
- [ ] Manage job postings (activate/deactivate)
- [ ] View applicants for a job
- [ ] Analyze candidate with AI
- [ ] Update application status
- [ ] Test legacy pages (Workers, Jobs, Match)

## 💡 Tips

1. **Create multiple accounts** to test the full flow
2. **Add varied skills** to profiles for better AI matching
3. **Use realistic data** to see how AI analysis works
4. **Check console logs** for debugging info
5. **Monitor network tab** to see API calls

## 🎓 Learning Resources

- **Next.js 15**: https://nextjs.org/docs
- **FastAPI**: https://fastapi.tiangolo.com/
- **Shadcn UI**: https://ui.shadcn.com/
- **TailwindCSS**: https://tailwindcss.com/
- **Google Gemini**: https://ai.google.dev/

## 🆘 Troubleshooting

**Backend won't start:**
- Check Python version (3.8+)
- Install requirements: `pip install -r requirements.txt`
- Check port 8000 isn't in use

**Frontend won't start:**
- Check Node version (18+)
- Install dependencies: `npm install`
- Clear cache: `npm clean cache --force`

**Can't login:**
- Make sure backend is running
- Check browser console for errors
- Verify API URL in environment

**AI features not working:**
- Check if Gemini API key is set
- Mock fallback should work without API key
- Check backend console for error messages

---

## 🎉 You're All Set!

The SmartHire platform is now fully functional with dual user types, AI-powered matching, and comprehensive dashboards. Start by creating accounts for both Job Seekers and Recruiters to experience the complete flow!
