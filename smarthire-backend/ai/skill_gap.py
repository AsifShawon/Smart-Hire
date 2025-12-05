import os
from typing import List, Dict, Any, Optional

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

def analyze_skill_gap(worker_skills: List[str], 
                     required_skills: List[str],
                     missing_skills: List[str],
                     worker_name: str,
                     job_title: str) -> Dict[str, Any]:
    """
    Analyze skill gap and provide learning suggestions.
    Uses Gemini API if available, otherwise provides mock suggestions.
    """
    if GEMINI_AVAILABLE and os.getenv("GEMINI_API_KEY"):
        try:
            return _gemini_skill_gap_analysis(
                worker_skills, required_skills, missing_skills, 
                worker_name, job_title
            )
        except Exception as e:
            print(f"Gemini API error: {e}, using mock suggestions")
            return _mock_skill_gap_analysis(missing_skills)
    else:
        return _mock_skill_gap_analysis(missing_skills)

def _gemini_skill_gap_analysis(worker_skills: List[str],
                               required_skills: List[str],
                               missing_skills: List[str],
                               worker_name: str,
                               job_title: str) -> Dict[str, Any]:
    """Use Gemini to analyze skill gaps and provide suggestions."""
    
    prompt = f"""
    Analyze the skill gap for {worker_name} applying for the {job_title} position.
    
    Current Skills: {', '.join(worker_skills)}
    Required Skills: {', '.join(required_skills)}
    Missing Skills: {', '.join(missing_skills)}
    
    Provide:
    1. A brief list of the missing skills (comma-separated)
    2. 2-3 specific, actionable learning suggestions for acquiring these skills
    3. An estimated time to acquire these skills
    
    Format your response as:
    MISSING: skill1, skill2, skill3
    SUGGESTIONS:
    - Suggestion 1
    - Suggestion 2
    - Suggestion 3
    TIME: X months
    """
    
    response = model.generate_content(prompt)
    text = response.text
    
    # Parse response
    suggestions = []
    estimated_time = "3-6 months"
    
    lines = text.split('\n')
    in_suggestions = False
    
    for line in lines:
        line = line.strip()
        if line.startswith('SUGGESTIONS:'):
            in_suggestions = True
        elif line.startswith('TIME:'):
            estimated_time = line.replace('TIME:', '').strip()
            in_suggestions = False
        elif in_suggestions and line.startswith('-'):
            suggestions.append(line[1:].strip())
    
    if not suggestions:
        suggestions = [
            f"Complete online courses or certifications in {missing_skills[0] if missing_skills else 'required skills'}",
            "Build practical projects demonstrating the new skills",
            "Contribute to open-source projects using these technologies"
        ]
    
    return {
        "learning_suggestions": suggestions[:3],
        "estimated_time": estimated_time
    }

def _mock_skill_gap_analysis(missing_skills: List[str]) -> Dict[str, Any]:
    """Provide mock skill gap analysis."""
    
    if not missing_skills:
        return {
            "learning_suggestions": [
                "Continue building expertise in your current skill set",
                "Stay updated with industry trends and best practices",
                "Consider mentoring others to deepen your knowledge"
            ],
            "estimated_time": "Ongoing"
        }
    
    suggestions = []
    
    # Generate contextual suggestions
    for skill in missing_skills[:2]:
        skill_lower = skill.lower()
        
        if any(lang in skill_lower for lang in ['python', 'java', 'javascript', 'go', 'rust']):
            suggestions.append(f"Complete an advanced {skill} course on platforms like Coursera or Udemy")
        elif any(fw in skill_lower for fw in ['react', 'angular', 'vue', 'django', 'spring']):
            suggestions.append(f"Build 2-3 projects using {skill} and deploy them to showcase")
        elif any(tool in skill_lower for tool in ['docker', 'kubernetes', 'aws', 'azure', 'gcp']):
            suggestions.append(f"Get certified in {skill} and practice with hands-on labs")
        else:
            suggestions.append(f"Take specialized training in {skill} through official documentation and tutorials")
    
    # Add a general suggestion
    suggestions.append("Contribute to open-source projects to gain real-world experience")
    
    # Estimate time based on number of missing skills
    if len(missing_skills) <= 2:
        estimated_time = "2-3 months"
    elif len(missing_skills) <= 4:
        estimated_time = "3-6 months"
    else:
        estimated_time = "6-12 months"
    
    return {
        "learning_suggestions": suggestions[:3],
        "estimated_time": estimated_time
    }

def analyze_worker_profile(worker: Dict[str, Any]) -> Dict[str, Any]:
    """
    Analyze worker profile and provide improvements.
    Uses Gemini if available, otherwise provides mock analysis.
    """
    if GEMINI_AVAILABLE and os.getenv("GEMINI_API_KEY"):
        try:
            return _gemini_profile_analysis(worker)
        except Exception as e:
            print(f"Gemini API error: {e}, using mock analysis")
            return _mock_profile_analysis(worker)
    else:
        return _mock_profile_analysis(worker)

def _gemini_profile_analysis(worker: Dict[str, Any]) -> Dict[str, Any]:
    """Use Gemini to analyze worker profile."""
    
    prompt = f"""
    Analyze this professional profile:
    
    Name: {worker['name']}
    Title: {worker['title']}
    Experience: {worker['experience_years']} years
    Skills: {', '.join(worker['skills'])}
    Bio: {worker['bio']}
    
    Provide:
    1. A brief summary (1 sentence)
    2. Top 2-3 strengths
    3. 2-3 areas for improvement
    4. 2-3 career recommendations
    
    Keep each point concise and actionable.
    """
    
    response = model.generate_content(prompt)
    
    # For simplicity, return mock format
    # In production, you'd parse the Gemini response
    return _mock_profile_analysis(worker)

def _mock_profile_analysis(worker: Dict[str, Any]) -> Dict[str, Any]:
    """Provide mock profile analysis."""
    
    exp_years = worker.get('experience_years', 0)
    skills = worker.get('skills', [])
    
    # Generate summary
    if exp_years >= 7:
        level = "Senior"
    elif exp_years >= 3:
        level = "Mid-level"
    else:
        level = "Junior"
    
    summary = f"{level} {worker['title']} with {exp_years} years of experience and expertise in {len(skills)} technologies"
    
    # Identify strengths
    strengths = [
        f"Strong technical foundation with {len(skills)} diverse skills",
        f"{exp_years}+ years of hands-on industry experience",
    ]
    
    if len(skills) > 10:
        strengths.append("Versatile skill set across multiple domains")
    elif any(s.lower() in ['python', 'java', 'javascript', 'react', 'node.js'] for s in skills):
        strengths.append("Proficient in high-demand technologies")
    
    # Suggest improvements
    improvements = []
    if exp_years < 3:
        improvements.append("Gain more years of professional experience")
    if len(skills) < 8:
        improvements.append("Expand technical skill set with emerging technologies")
    improvements.append("Obtain relevant certifications to validate expertise")
    
    # Generate recommendations
    recommendations = [
        "Focus on deepening expertise in core technologies",
        "Build a portfolio of projects showcasing skills",
        "Network with industry professionals and attend tech conferences"
    ]
    
    if exp_years >= 5:
        recommendations.append("Consider moving into technical leadership roles")
    
    return {
        "summary": summary,
        "strengths": strengths[:3],
        "improvements": improvements[:3],
        "recommendations": recommendations[:3]
    }
