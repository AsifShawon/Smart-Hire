from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# User Models
class User(BaseModel):
    id: str
    email: str
    name: str
    user_type: str  # "job_seeker", "recruiter", or "admin"
    created_at: Optional[str] = None

class SignupRequest(BaseModel):
    email: str
    password: str
    name: str
    user_type: str  # "job_seeker", "recruiter", or "admin"
    company: Optional[str] = None  # For recruiters

class LoginRequest(BaseModel):
    email: str
    password: str

# Job Seeker Profile
class JobSeekerProfile(BaseModel):
    user_id: str
    title: str
    skills: List[str]
    experience_years: int
    location: str
    bio: str
    education: Optional[str] = None
    resume_url: Optional[str] = None
    email_notifications: bool = True

class UpdateProfileRequest(BaseModel):
    title: Optional[str] = None
    skills: Optional[List[str]] = None
    experience_years: Optional[int] = None
    location: Optional[str] = None
    bio: Optional[str] = None
    education: Optional[str] = None

# Job Models
class Job(BaseModel):
    id: str
    title: str
    company: str
    recruiter_id: str
    required_skills: List[str]
    experience_required: int
    location: str
    description: str
    salary_range: Optional[str] = None
    posted_at: Optional[str] = None
    status: str = "active"  # active, closed

class CreateJobRequest(BaseModel):
    title: str
    required_skills: List[str]
    experience_required: int
    location: str
    description: str
    salary_range: Optional[str] = None

class UpdateJobRequest(BaseModel):
    title: Optional[str] = None
    required_skills: Optional[List[str]] = None
    experience_required: Optional[int] = None
    location: Optional[str] = None
    description: Optional[str] = None
    salary_range: Optional[str] = None
    status: Optional[str] = None

# Application Models
class Application(BaseModel):
    id: str
    job_id: str
    job_seeker_id: str
    status: str  # "pending", "reviewed", "accepted", "rejected"
    applied_at: str
    cover_letter: Optional[str] = None
    match_score: Optional[float] = None

class ApplyJobRequest(BaseModel):
    job_id: str
    cover_letter: Optional[str] = None

class UpdateApplicationStatusRequest(BaseModel):
    application_id: str
    status: str  # "reviewed", "accepted", "rejected"

# Legacy Models (for backward compatibility)
class Worker(BaseModel):
    id: str
    name: str
    title: str
    skills: List[str]
    experience_years: int
    location: str
    bio: str

class MatchResult(BaseModel):
    item: dict
    score: float
    missing_skills: Optional[List[str]] = None
    explanation: Optional[str] = None

class MatchRequest(BaseModel):
    worker_id: Optional[str] = None
    job_id: Optional[str] = None
    top_k: int = 5

class SkillGapRequest(BaseModel):
    worker_id: str
    job_id: str

class SkillGapAnalysis(BaseModel):
    worker_name: str
    job_title: str
    missing_skills: List[str]
    learning_suggestions: List[str]
    estimated_time: str

class ProfileAnalysisRequest(BaseModel):
    worker_id: str

class ProfileAnalysis(BaseModel):
    summary: str
    strengths: List[str]
    improvements: List[str]
    recommendations: List[str]

# Candidate Analysis (for recruiters)
class CandidateAnalysisRequest(BaseModel):
    application_id: str

class CandidateAnalysis(BaseModel):
    candidate_name: str
    job_title: str
    match_score: float
    skill_match: float
    experience_match: str
    strengths: List[str]
    concerns: List[str]
    recommendation: str
    estimated_value: str

# Job Recommendations
class JobRecommendationsRequest(BaseModel):
    job_seeker_id: str
    limit: int = 5
