const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// ============================================================================
// USER TYPES
// ============================================================================

export interface User {
  id: string;
  email: string;
  name: string;
  user_type: 'job_seeker' | 'recruiter' | 'admin';
  created_at?: string;
}

export interface JobSeekerProfile {
  user_id: string;
  title: string;
  skills: string[];
  experience_years: number;
  location: string;
  bio: string;
  education?: string;
  resume_url?: string;
  email_notifications: boolean;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  recruiter_id: string;
  required_skills: string[];
  experience_required: number;
  location: string;
  description: string;
  salary_range?: string;
  posted_at?: string;
  status: string;
}

export interface Application {
  id: string;
  job_id: string;
  job_seeker_id: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  applied_at: string;
  cover_letter?: string;
  match_score?: number;
}

export interface CandidateAnalysis {
  candidate_name: string;
  job_title: string;
  match_score: number;
  skill_match: number;
  experience_match: string;
  strengths: string[];
  concerns: string[];
  recommendation: string;
  estimated_value: string;
}

export interface JobRecommendation {
  job: Job;
  match_score: number;
  reason: string;
}

// Legacy types
export interface Worker {
  id: string;
  name: string;
  title: string;
  skills: string[];
  experience_years: number;
  location: string;
  bio: string;
}

export interface MatchResult {
  item: Worker | Job;
  score: number;
  missing_skills?: string[];
  explanation?: string;
}

export interface SkillGapAnalysis {
  worker_name: string;
  job_title: string;
  missing_skills: string[];
  learning_suggestions: string[];
  estimated_time: string;
}

export interface ProfileAnalysis {
  summary: string;
  strengths: string[];
  improvements: string[];
  recommendations: string[];
}

// ============================================================================
// HELPER FUNCTION
// ============================================================================

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `API Error: ${response.statusText}`);
  }

  return response.json();
}

// ============================================================================
// API FUNCTIONS
// ============================================================================

export const api = {
  // ============================================================================
  // AUTHENTICATION
  // ============================================================================
  
  signup: (data: { email: string; password: string; name: string; user_type: 'job_seeker' | 'recruiter'; company?: string }) =>
    fetchAPI<User>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  login: (data: { email: string; password: string }) =>
    fetchAPI<User>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getCurrentUser: (userId: string) =>
    fetchAPI<User>(`/auth/me/${userId}`),

  // ============================================================================
  // JOB SEEKER
  // ============================================================================

  getJobSeekerProfile: (userId: string) =>
    fetchAPI<JobSeekerProfile>(`/job-seeker/profile/${userId}`),

  updateJobSeekerProfile: (userId: string, data: Partial<JobSeekerProfile>) =>
    fetchAPI<JobSeekerProfile>(`/job-seeker/profile/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  browseJobs: () =>
    fetchAPI<Job[]>('/job-seeker/jobs'),

  getJobRecommendations: (jobSeekerId: string, limit: number = 5) =>
    fetchAPI<JobRecommendation[]>('/job-seeker/recommendations', {
      method: 'POST',
      body: JSON.stringify({ job_seeker_id: jobSeekerId, limit }),
    }),

  applyForJob: (userId: string, jobId: string, coverLetter?: string) =>
    fetchAPI<Application>(`/job-seeker/apply?user_id=${userId}`, {
      method: 'POST',
      body: JSON.stringify({ job_id: jobId, cover_letter: coverLetter }),
    }),

  getMyApplications: (userId: string) =>
    fetchAPI<Application[]>(`/job-seeker/applications/${userId}`),

  // ============================================================================
  // RECRUITER
  // ============================================================================

  createJob: (recruiterId: string, data: {
    title: string;
    required_skills: string[];
    experience_required: number;
    location: string;
    description: string;
    salary_range?: string;
  }) =>
    fetchAPI<Job>(`/recruiter/jobs/${recruiterId}`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getRecruiterJobs: (recruiterId: string) =>
    fetchAPI<Job[]>(`/recruiter/jobs/${recruiterId}`),

  updateJob: (jobId: string, data: Partial<Job>) =>
    fetchAPI<Job>(`/recruiter/jobs/${jobId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  getJobApplicants: (jobId: string) =>
    fetchAPI<Array<{ application: Application; candidate: JobSeekerProfile & { name: string; email: string } }>>(`/recruiter/applicants/${jobId}`),

  analyzeCandidateForJob: (applicationId: string) =>
    fetchAPI<CandidateAnalysis>('/recruiter/analyze-candidate', {
      method: 'POST',
      body: JSON.stringify({ application_id: applicationId }),
    }),

  updateApplicationStatus: (applicationId: string, status: 'reviewed' | 'accepted' | 'rejected') =>
    fetchAPI<{ message: string; application: Application }>('/recruiter/application-status', {
      method: 'PUT',
      body: JSON.stringify({ application_id: applicationId, status }),
    }),

  // ============================================================================
  // LEGACY (for backward compatibility)
  // ============================================================================
  
  getWorkers: () => fetchAPI<Worker[]>('/workers'),

  getJobs: () => fetchAPI<Job[]>('/jobs'),

  findMatchesForWorker: (workerId: string, topK: number = 5) =>
    fetchAPI<MatchResult[]>('/match', {
      method: 'POST',
      body: JSON.stringify({ worker_id: workerId, top_k: topK }),
    }),

  findMatchesForJob: (jobId: string, topK: number = 5) =>
    fetchAPI<MatchResult[]>('/match', {
      method: 'POST',
      body: JSON.stringify({ job_id: jobId, top_k: topK }),
    }),

  getSkillGap: (workerId: string, jobId: string) =>
    fetchAPI<SkillGapAnalysis>('/ai/skill-gap', {
      method: 'POST',
      body: JSON.stringify({ worker_id: workerId, job_id: jobId }),
    }),

  getProfileAnalysis: (workerId: string) =>
    fetchAPI<ProfileAnalysis>('/ai/profile-analysis', {
      method: 'POST',
      body: JSON.stringify({ worker_id: workerId }),
    }),
};
