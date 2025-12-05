import os
from typing import List, Dict, Any
from datetime import datetime

from ai.embeddings import generate_worker_embedding, generate_job_embedding
from ai.skill_gap import analyze_skill_gap
from utils.similarity import calculate_skill_match, find_top_matches

# Try to import Gemini
try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
    
    api_key = os.getenv("GEMINI_API_KEY")
    if api_key:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-pro')
    else:
        GEMINI_AVAILABLE = False
except ImportError:
    GEMINI_AVAILABLE = False

def analyze_candidate_for_job(candidate: Dict[str, Any], job: Dict[str, Any], 
                               application: Dict[str, Any]) -> Dict[str, Any]:
    """
    Analyze a candidate's fit for a job using Gemini AI.
    Provides detailed analysis for recruiters.
    """
    candidate_skills = candidate.get("skills", [])
    required_skills = job.get("required_skills", [])
    candidate_exp = candidate.get("experience_years", 0)
    required_exp = job.get("experience_required", 0)
    
    # Calculate skill match
    skill_score, missing_skills = calculate_skill_match(candidate_skills, required_skills)
    
    # Calculate overall match score (weighted)
    exp_score = min(1.0, candidate_exp / max(required_exp, 1))
    overall_score = (skill_score * 0.7) + (exp_score * 0.3)
    
    if GEMINI_AVAILABLE and os.getenv("GEMINI_API_KEY"):
        try:
            return _gemini_candidate_analysis(
                candidate, job, application, overall_score, 
                skill_score, missing_skills
            )
        except Exception as e:
            print(f"Gemini API error: {e}, using mock analysis")
            return _mock_candidate_analysis(
                candidate, job, overall_score, skill_score, missing_skills
            )
    else:
        return _mock_candidate_analysis(
            candidate, job, overall_score, skill_score, missing_skills
        )

def _gemini_candidate_analysis(candidate: Dict, job: Dict, application: Dict,
                                overall_score: float, skill_score: float,
                                missing_skills: List[str]) -> Dict[str, Any]:
    """Use Gemini for detailed candidate analysis."""
    
    prompt = f"""
    Analyze this job candidate for a recruiter:
    
    CANDIDATE:
    - Name: {candidate.get('name', 'Unknown')}
    - Title: {candidate.get('title', 'N/A')}
    - Experience: {candidate.get('experience_years', 0)} years
    - Skills: {', '.join(candidate.get('skills', []))}
    - Education: {candidate.get('education', 'Not specified')}
    - Bio: {candidate.get('bio', 'N/A')}
    
    JOB REQUIREMENTS:
    - Title: {job.get('title', 'N/A')}
    - Required Experience: {job.get('experience_required', 0)} years
    - Required Skills: {', '.join(job.get('required_skills', []))}
    - Description: {job.get('description', 'N/A')}
    
    MATCH SCORES:
    - Overall Match: {overall_score * 100:.1f}%
    - Skill Match: {skill_score * 100:.1f}%
    - Missing Skills: {', '.join(missing_skills) if missing_skills else 'None'}
    
    Provide:
    1. Top 2-3 STRENGTHS of this candidate
    2. Top 2-3 CONCERNS or gaps
    3. A RECOMMENDATION (Strong Hire / Consider / Not Recommended)
    4. ESTIMATED VALUE to company (High / Medium / Low with brief reason)
    
    Keep each point very concise (one sentence).
    
    Format:
    STRENGTHS:
    - Point 1
    - Point 2
    
    CONCERNS:
    - Point 1
    - Point 2
    
    RECOMMENDATION: [Strong Hire/Consider/Not Recommended]
    
    VALUE: [High/Medium/Low] - [reason]
    """
    
    response = model.generate_content(prompt)
    text = response.text
    
    # Parse response
    strengths = []
    concerns = []
    recommendation = "Consider for interview"
    estimated_value = "Medium - Balanced candidate"
    
    lines = text.split('\n')
    section = None
    
    for line in lines:
        line = line.strip()
        if line.startswith('STRENGTHS:'):
            section = 'strengths'
        elif line.startswith('CONCERNS:'):
            section = 'concerns'
        elif line.startswith('RECOMMENDATION:'):
            recommendation = line.replace('RECOMMENDATION:', '').strip()
            section = None
        elif line.startswith('VALUE:'):
            estimated_value = line.replace('VALUE:', '').strip()
            section = None
        elif line.startswith('-') and section:
            text = line[1:].strip()
            if section == 'strengths':
                strengths.append(text)
            elif section == 'concerns':
                concerns.append(text)
    
    # Fallback if parsing fails
    if not strengths:
        strengths = _get_default_strengths(candidate, job, skill_score)
    if not concerns:
        concerns = _get_default_concerns(candidate, job, missing_skills)
    
    return {
        "match_score": round(overall_score, 2),
        "skill_match": round(skill_score, 2),
        "experience_match": _get_experience_match_text(
            candidate.get('experience_years', 0),
            job.get('experience_required', 0)
        ),
        "strengths": strengths[:3],
        "concerns": concerns[:3],
        "recommendation": recommendation,
        "estimated_value": estimated_value
    }

def _mock_candidate_analysis(candidate: Dict, job: Dict, overall_score: float,
                             skill_score: float, missing_skills: List[str]) -> Dict[str, Any]:
    """Provide mock candidate analysis."""
    
    strengths = _get_default_strengths(candidate, job, skill_score)
    concerns = _get_default_concerns(candidate, job, missing_skills)
    
    # Determine recommendation
    if overall_score >= 0.8:
        recommendation = "Strong Hire - Excellent match for the position"
        value = "High - Candidate exceeds requirements and can contribute immediately"
    elif overall_score >= 0.6:
        recommendation = "Consider - Good candidate with some gaps to address"
        value = "Medium - Solid fit with room for growth"
    else:
        recommendation = "Not Recommended - Significant skill/experience gaps"
        value = "Low - Would require extensive training and onboarding"
    
    return {
        "match_score": round(overall_score, 2),
        "skill_match": round(skill_score, 2),
        "experience_match": _get_experience_match_text(
            candidate.get('experience_years', 0),
            job.get('experience_required', 0)
        ),
        "strengths": strengths[:3],
        "concerns": concerns[:3],
        "recommendation": recommendation,
        "estimated_value": value
    }

def _get_default_strengths(candidate: Dict, job: Dict, skill_score: float) -> List[str]:
    """Generate default strengths."""
    strengths = []
    
    candidate_skills = set(s.lower() for s in candidate.get('skills', []))
    required_skills = set(s.lower() for s in job.get('required_skills', []))
    matching_skills = candidate_skills.intersection(required_skills)
    
    if skill_score >= 0.7:
        strengths.append(f"Strong technical skills with {len(matching_skills)} matching competencies")
    
    exp_years = candidate.get('experience_years', 0)
    if exp_years >= job.get('experience_required', 0):
        strengths.append(f"Meets experience requirements with {exp_years} years in the field")
    
    if candidate.get('education'):
        strengths.append(f"Qualified educational background: {candidate['education']}")
    
    if len(candidate.get('skills', [])) > len(job.get('required_skills', [])):
        strengths.append("Brings additional skills beyond job requirements")
    
    if not strengths:
        strengths.append("Motivated candidate with relevant background")
    
    return strengths

def _get_default_concerns(candidate: Dict, job: Dict, missing_skills: List[str]) -> List[str]:
    """Generate default concerns."""
    concerns = []
    
    if missing_skills:
        if len(missing_skills) > 3:
            concerns.append(f"Missing {len(missing_skills)} key skills including {', '.join(missing_skills[:2])}")
        else:
            concerns.append(f"Lacks experience in {', '.join(missing_skills)}")
    
    exp_years = candidate.get('experience_years', 0)
    required_exp = job.get('experience_required', 0)
    if exp_years < required_exp:
        gap = required_exp - exp_years
        concerns.append(f"Experience level {gap} year(s) below requirement")
    
    if not candidate.get('education'):
        concerns.append("Educational background not specified")
    
    if len(concerns) == 0:
        concerns.append("No major concerns identified")
    
    return concerns

def _get_experience_match_text(candidate_exp: int, required_exp: int) -> str:
    """Get experience match description."""
    if candidate_exp >= required_exp + 2:
        return f"Exceeds requirement ({candidate_exp} vs {required_exp} years)"
    elif candidate_exp >= required_exp:
        return f"Meets requirement ({candidate_exp} years)"
    else:
        gap = required_exp - candidate_exp
        return f"Below requirement by {gap} year(s)"

def get_job_recommendations(profile: Dict, all_jobs: List[Dict], limit: int = 5) -> List[Dict]:
    """
    Get personalized job recommendations for a job seeker.
    Uses embeddings and similarity matching.
    """
    if not all_jobs:
        return []
    
    # Create worker-like object from profile
    worker_obj = {
        "name": profile.get("name", "User"),
        "title": profile.get("title", ""),
        "skills": profile.get("skills", []),
        "bio": profile.get("bio", ""),
        "experience_years": profile.get("experience_years", 0)
    }
    
    # Generate embedding for the profile
    try:
        profile_embedding = generate_worker_embedding(worker_obj)
        
        # Generate embeddings for all jobs
        jobs_with_embeddings = []
        for job in all_jobs:
            if job.get("status") == "active":
                job_embedding = generate_job_embedding(job)
                jobs_with_embeddings.append((job, job_embedding))
        
        # Find top matches
        matches = find_top_matches(profile_embedding, jobs_with_embeddings, k=limit)
        
        # Format results
        recommendations = []
        for job, score in matches:
            skill_score, missing = calculate_skill_match(
                profile.get("skills", []),
                job.get("required_skills", [])
            )
            
            recommendations.append({
                "job": job,
                "match_score": round(score, 2),
                "skill_match": round(skill_score, 2),
                "missing_skills": missing,
                "reason": _get_recommendation_reason(score, skill_score, missing)
            })
        
        return recommendations
        
    except Exception as e:
        print(f"Error generating recommendations: {e}")
        # Fallback: simple skill-based matching
        return _simple_job_recommendations(profile, all_jobs, limit)

def _simple_job_recommendations(profile: Dict, all_jobs: List[Dict], limit: int) -> List[Dict]:
    """Fallback simple job recommendations based on skill overlap."""
    profile_skills = set(s.lower() for s in profile.get("skills", []))
    recommendations = []
    
    for job in all_jobs:
        if job.get("status") != "active":
            continue
            
        job_skills = set(s.lower() for s in job.get("required_skills", []))
        overlap = len(profile_skills.intersection(job_skills))
        total = len(job_skills)
        
        if total > 0:
            score = overlap / total
            missing = list(job_skills - profile_skills)
            
            recommendations.append({
                "job": job,
                "match_score": round(score, 2),
                "skill_match": round(score, 2),
                "missing_skills": missing,
                "reason": f"Matches {overlap}/{total} required skills"
            })
    
    # Sort by score and return top N
    recommendations.sort(key=lambda x: x["match_score"], reverse=True)
    return recommendations[:limit]

def _get_recommendation_reason(match_score: float, skill_score: float, 
                                missing_skills: List[str]) -> str:
    """Generate reason for job recommendation."""
    if match_score >= 0.8:
        return "Excellent match - Your profile strongly aligns with this role"
    elif match_score >= 0.6:
        if len(missing_skills) <= 2:
            return "Good fit - You meet most requirements"
        else:
            return f"Potential match - Consider upskilling in {len(missing_skills)} areas"
    else:
        return "Emerging opportunity - May require additional skills"
