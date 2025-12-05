from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import json
from typing import List, Optional
from pathlib import Path
from datetime import datetime
import uuid

from models import (
    # User models
    User, SignupRequest, LoginRequest,
    # Job Seeker models
    JobSeekerProfile, UpdateProfileRequest,
    # Job models
    Job, CreateJobRequest, UpdateJobRequest,
    # Application models
    Application, ApplyJobRequest, UpdateApplicationStatusRequest,
    # Analysis models
    SkillGapRequest, SkillGapAnalysis,
    ProfileAnalysisRequest, ProfileAnalysis,
    CandidateAnalysisRequest, CandidateAnalysis,
    JobRecommendationsRequest,
    # Legacy
    Worker, MatchRequest, MatchResult
)
from ai.graph import find_matches
from ai.skill_gap import analyze_skill_gap, analyze_worker_profile
from ai.recruiter_analysis import analyze_candidate_for_job, get_job_recommendations
from utils.similarity import calculate_skill_match

# Initialize FastAPI app
app = FastAPI(
    title="SmartHire API - User Based",
    description="AI-powered talent matching for Job Seekers and Recruiters",
    version="2.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data directory
DATA_DIR = Path(__file__).parent / "data"

# Helper functions for data persistence
def load_json(filename: str) -> list:
    """Load data from JSON file."""
    filepath = DATA_DIR / filename
    if filepath.exists():
        with open(filepath, "r") as f:
            return json.load(f)
    return []

def save_json(filename: str, data: list):
    """Save data to JSON file."""
    with open(DATA_DIR / filename, "w") as f:
        json.dump(data, f, indent=2)

# Load initial data
users_data = load_json("users.json")
profiles_data = load_json("profiles.json")
recruiter_jobs_data = load_json("recruiter_jobs.json")
applications_data = load_json("applications.json")

# Legacy data (keep for backward compatibility)
workers_data = load_json("workers.json")
jobs_data = load_json("jobs.json")

# ============================================================================
# AUTHENTICATION ENDPOINTS
# ============================================================================

@app.post("/auth/signup", response_model=User)
def signup(request: SignupRequest):
    """Dummy signup - no real authentication, just data storage."""
    # Check if email exists
    if any(u["email"] == request.email for u in users_data):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    user_id = str(uuid.uuid4())[:8]
    user = {
        "id": user_id,
        "email": request.email,
        "name": request.name,
        "user_type": request.user_type,
        "created_at": datetime.now().isoformat()
    }
    users_data.append(user)
    save_json("users.json", users_data)
    
    # Create profile based on user type
    if request.user_type == "job_seeker":
        profile = {
            "user_id": user_id,
            "title": "",
            "skills": [],
            "experience_years": 0,
            "location": "",
            "bio": "",
            "education": "",
            "email_notifications": True
        }
        profiles_data.append(profile)
        save_json("profiles.json", profiles_data)
    
    return user

@app.post("/auth/login", response_model=User)
def login(request: LoginRequest):
    """Dummy login - just find user by email (password check only for admin)."""
    user = next((u for u in users_data if u["email"] == request.email), None)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Check password only for admin user
    if user["user_type"] == "admin":
        if request.password != "admin123":
            raise HTTPException(status_code=401, detail="Invalid password")
    
    return user

@app.get("/auth/me/{user_id}", response_model=User)
def get_current_user(user_id: str):
    """Get current user info."""
    user = next((u for u in users_data if u["id"] == user_id), None)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

# ============================================================================
# JOB SEEKER ENDPOINTS
# ============================================================================

@app.get("/job-seeker/profile/{user_id}", response_model=JobSeekerProfile)
def get_job_seeker_profile(user_id: str):
    """Get job seeker profile."""
    profile = next((p for p in profiles_data if p["user_id"] == user_id), None)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile

@app.put("/job-seeker/profile/{user_id}", response_model=JobSeekerProfile)
def update_job_seeker_profile(user_id: str, request: UpdateProfileRequest):
    """Update job seeker profile."""
    profile = next((p for p in profiles_data if p["user_id"] == user_id), None)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    
    # Update fields
    if request.title is not None:
        profile["title"] = request.title
    if request.skills is not None:
        profile["skills"] = request.skills
    if request.experience_years is not None:
        profile["experience_years"] = request.experience_years
    if request.location is not None:
        profile["location"] = request.location
    if request.bio is not None:
        profile["bio"] = request.bio
    if request.education is not None:
        profile["education"] = request.education
    
    save_json("profiles.json", profiles_data)
    return profile

@app.get("/job-seeker/jobs", response_model=List[Job])
def browse_jobs():
    """Browse all active jobs (from both legacy and recruiter-posted)."""
    # Combine legacy jobs and recruiter jobs
    all_jobs = []
    
    # Add legacy jobs
    for job in jobs_data:
        all_jobs.append({
            **job,
            "recruiter_id": "legacy",
            "posted_at": "2025-01-01T00:00:00",
            "status": "active"
        })
    
    # Add recruiter jobs
    all_jobs.extend([j for j in recruiter_jobs_data if j.get("status") == "active"])
    
    return all_jobs

@app.post("/job-seeker/recommendations")
def get_recommendations(request: JobRecommendationsRequest):
    """Get personalized job recommendations based on profile."""
    # Get profile
    profile = next((p for p in profiles_data if p["user_id"] == request.job_seeker_id), None)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    
    # Get user info
    user = next((u for u in users_data if u["id"] == request.job_seeker_id), None)
    
    # Get all active jobs
    all_jobs = []
    for job in jobs_data:
        all_jobs.append({**job, "recruiter_id": "legacy", "status": "active"})
    all_jobs.extend([j for j in recruiter_jobs_data if j.get("status") == "active"])
    
    # Generate recommendations
    profile_with_name = {**profile, "name": user["name"] if user else "User"}
    recommendations = get_job_recommendations(profile_with_name, all_jobs, request.limit)
    
    return recommendations

@app.post("/job-seeker/apply", response_model=Application)
def apply_for_job(user_id: str, request: ApplyJobRequest):
    """Apply for a job."""
    # Verify user exists and is a job seeker
    user = next((u for u in users_data if u["id"] == user_id), None)
    if not user or user["user_type"] != "job_seeker":
        raise HTTPException(status_code=403, detail="Only job seekers can apply")
    
    # Check if already applied
    existing = next((a for a in applications_data 
                    if a["job_id"] == request.job_id and a["job_seeker_id"] == user_id), None)
    if existing:
        raise HTTPException(status_code=400, detail="Already applied to this job")
    
    # Create application
    application = {
        "id": str(uuid.uuid4())[:8],
        "job_id": request.job_id,
        "job_seeker_id": user_id,
        "status": "pending",
        "applied_at": datetime.now().isoformat(),
        "cover_letter": request.cover_letter,
        "match_score": None
    }
    
    # Calculate match score
    profile = next((p for p in profiles_data if p["user_id"] == user_id), None)
    if profile:
        # Find job
        job = None
        for j in jobs_data:
            if j["id"] == request.job_id:
                job = j
                break
        if not job:
            job = next((j for j in recruiter_jobs_data if j["id"] == request.job_id), None)
        
        if job:
            skill_score, _ = calculate_skill_match(profile["skills"], job["required_skills"])
            exp_score = min(1.0, profile["experience_years"] / max(job["experience_required"], 1))
            application["match_score"] = round((skill_score * 0.7 + exp_score * 0.3), 2)
    
    applications_data.append(application)
    save_json("applications.json", applications_data)
    
    return application

@app.get("/job-seeker/applications/{user_id}", response_model=List[Application])
def get_my_applications(user_id: str):
    """Get all applications for a job seeker."""
    apps = [a for a in applications_data if a["job_seeker_id"] == user_id]
    return apps

# ============================================================================
# RECRUITER ENDPOINTS
# ============================================================================

@app.post("/recruiter/jobs/{recruiter_id}", response_model=Job)
def create_job(recruiter_id: str, request: CreateJobRequest):
    """Create a new job posting."""
    # Verify recruiter
    user = next((u for u in users_data if u["id"] == recruiter_id), None)
    if not user or user["user_type"] != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can post jobs")
    
    # Create job
    job = {
        "id": str(uuid.uuid4())[:8],
        "title": request.title,
        "company": user.get("name", "Company"),  # Use user name as company
        "recruiter_id": recruiter_id,
        "required_skills": request.required_skills,
        "experience_required": request.experience_required,
        "location": request.location,
        "description": request.description,
        "salary_range": request.salary_range,
        "posted_at": datetime.now().isoformat(),
        "status": "active"
    }
    
    recruiter_jobs_data.append(job)
    save_json("recruiter_jobs.json", recruiter_jobs_data)
    
    return job

@app.get("/recruiter/jobs/{recruiter_id}", response_model=List[Job])
def get_recruiter_jobs(recruiter_id: str):
    """Get all jobs posted by a recruiter."""
    jobs = [j for j in recruiter_jobs_data if j["recruiter_id"] == recruiter_id]
    return jobs

@app.put("/recruiter/jobs/{job_id}", response_model=Job)
def update_job(job_id: str, request: UpdateJobRequest):
    """Update a job posting."""
    job = next((j for j in recruiter_jobs_data if j["id"] == job_id), None)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    # Update fields
    if request.title is not None:
        job["title"] = request.title
    if request.required_skills is not None:
        job["required_skills"] = request.required_skills
    if request.experience_required is not None:
        job["experience_required"] = request.experience_required
    if request.location is not None:
        job["location"] = request.location
    if request.description is not None:
        job["description"] = request.description
    if request.salary_range is not None:
        job["salary_range"] = request.salary_range
    if request.status is not None:
        job["status"] = request.status
    
    save_json("recruiter_jobs.json", recruiter_jobs_data)
    return job

@app.get("/recruiter/applicants/{job_id}")
def get_job_applicants(job_id: str):
    """Get all applicants for a job."""
    # Get applications for this job
    apps = [a for a in applications_data if a["job_id"] == job_id]
    
    # Enrich with candidate info
    enriched = []
    for app in apps:
        profile = next((p for p in profiles_data if p["user_id"] == app["job_seeker_id"]), None)
        user = next((u for u in users_data if u["id"] == app["job_seeker_id"]), None)
        
        if profile and user:
            enriched.append({
                "application": app,
                "candidate": {
                    "name": user["name"],
                    "email": user["email"],
                    **profile
                }
            })
    
    return enriched

@app.post("/recruiter/analyze-candidate", response_model=CandidateAnalysis)
def analyze_candidate(request: CandidateAnalysisRequest):
    """Analyze a candidate's fit for a job (AI-powered)."""
    # Get application
    app = next((a for a in applications_data if a["id"] == request.application_id), None)
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    
    # Get candidate profile
    profile = next((p for p in profiles_data if p["user_id"] == app["job_seeker_id"]), None)
    user = next((u for u in users_data if u["id"] == app["job_seeker_id"]), None)
    if not profile or not user:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    # Get job
    job = next((j for j in recruiter_jobs_data if j["id"] == app["job_id"]), None)
    if not job:
        # Try legacy jobs
        job = next((j for j in jobs_data if j["id"] == app["job_id"]), None)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    # Prepare candidate object
    candidate = {
        **profile,
        "name": user["name"]
    }
    
    # Analyze with AI
    analysis = analyze_candidate_for_job(candidate, job, app)
    
    return CandidateAnalysis(
        candidate_name=user["name"],
        job_title=job["title"],
        **analysis
    )

@app.put("/recruiter/application-status")
def update_application_status(request: UpdateApplicationStatusRequest):
    """Update application status (reviewed, accepted, rejected)."""
    app = next((a for a in applications_data if a["id"] == request.application_id), None)
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    
    app["status"] = request.status
    save_json("applications.json", applications_data)
    
    return {"message": "Status updated", "application": app}

# ============================================================================
# LEGACY ENDPOINTS (for backward compatibility)
# ============================================================================

@app.get("/")
def read_root():
    """Health check endpoint."""
    return {
        "message": "SmartHire API v2.0 - User Based System",
        "version": "2.0.0",
        "users": len(users_data),
        "profiles": len(profiles_data),
        "jobs": len(jobs_data) + len(recruiter_jobs_data),
        "applications": len(applications_data)
    }

@app.get("/workers", response_model=List[Worker])
def get_workers():
    """Legacy: Get all workers."""
    return workers_data

@app.get("/jobs", response_model=List[Job])
def get_jobs():
    """Legacy: Get all jobs."""
    # Return combined jobs
    all_jobs = []
    for job in jobs_data:
        all_jobs.append({**job, "recruiter_id": "legacy", "status": "active"})
    all_jobs.extend(recruiter_jobs_data)
    return all_jobs

@app.post("/match", response_model=List[MatchResult])
def match(request: MatchRequest):
    """Legacy: Find matches."""
    if request.worker_id:
        worker = next((w for w in workers_data if w["id"] == request.worker_id), None)
        if not worker:
            raise HTTPException(status_code=404, detail="Worker not found")
        
        all_jobs = []
        for job in jobs_data:
            all_jobs.append({**job, "recruiter_id": "legacy"})
        all_jobs.extend(recruiter_jobs_data)
        
        matches = find_matches(worker, "worker", all_jobs, request.top_k)
        return matches
    
    elif request.job_id:
        job = next((j for j in jobs_data if j["id"] == request.job_id), None)
        if not job:
            job = next((j for j in recruiter_jobs_data if j["id"] == request.job_id), None)
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        
        matches = find_matches(job, "job", workers_data, request.top_k)
        return matches
    
    else:
        raise HTTPException(status_code=400, detail="Either worker_id or job_id required")

@app.get("/health")
def health_check():
    """Health check."""
    return {
        "status": "healthy",
        "version": "2.0.0",
        "features": ["job_seeker", "recruiter", "ai_analysis"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
