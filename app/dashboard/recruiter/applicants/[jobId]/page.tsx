"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { api, User, Job, CandidateAnalysis } from "@/lib/api";
import { 
  ArrowLeft, 
  Sparkles, 
  User as UserIcon,
  Mail,
  MapPin,
  Briefcase,
  GraduationCap,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle
} from "lucide-react";

export default function ApplicantsPage() {
  const router = useRouter();
  const params = useParams();
  const jobId = params?.jobId as string;

  const [user, setUser] = useState<User | null>(null);
  const [job, setJob] = useState<Job | null>(null);
  const [applicants, setApplicants] = useState<any[]>([]);
  const [analyses, setAnalyses] = useState<{ [key: string]: CandidateAnalysis }>({});
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState<string | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    const loadApplicants = async () => {
      try {
        const userStr = localStorage.getItem('user');
        if (!userStr) {
          router.push('/login');
          return;
        }

        const userData = JSON.parse(userStr);
        if (userData.user_type !== 'recruiter') {
          router.push('/dashboard/seeker');
          return;
        }

        setUser(userData);

        // Load job details
        const recruiterJobs = await api.getRecruiterJobs(userData.id);
        const jobData = recruiterJobs.find(j => j.id === jobId);
        
        if (!jobData) {
          // Try loading from all jobs (legacy)
          const allJobs = await api.browseJobs();
          const legacyJob = allJobs.find(j => j.id === jobId);
          if (legacyJob) {
            setJob(legacyJob);
          } else {
            throw new Error('Job not found');
          }
        } else {
          setJob(jobData);
        }

        // Load applicants
        const applicantsData = await api.getJobApplicants(jobId);
        setApplicants(applicantsData);
      } catch (error) {
        console.error('Failed to load applicants:', error);
        alert('Failed to load applicants');
      } finally {
        setLoading(false);
      }
    };

    if (jobId) {
      loadApplicants();
    }
  }, [router, jobId]);

  const analyzeCandidate = async (applicationId: string) => {
    setAnalyzing(applicationId);
    try {
      const analysis = await api.analyzeCandidateForJob(applicationId);
      setAnalyses({ ...analyses, [applicationId]: analysis });
    } catch (error: any) {
      alert(error.message || "Failed to analyze candidate");
    } finally {
      setAnalyzing(null);
    }
  };

  const updateStatus = async (applicationId: string, status: 'reviewed' | 'accepted' | 'rejected') => {
    setUpdating(applicationId);
    try {
      await api.updateApplicationStatus(applicationId, status);
      
      // Update local state
      setApplicants(applicants.map(app => 
        app.application.id === applicationId 
          ? { ...app, application: { ...app.application, status } }
          : app
      ));
    } catch (error: any) {
      alert(error.message || "Failed to update status");
    } finally {
      setUpdating(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="h-12 w-12 text-blue-500 animate-pulse mx-auto mb-4" />
          <p className="text-zinc-400">Loading applicants...</p>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      reviewed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      accepted: "bg-green-500/20 text-green-400 border-green-500/30",
      rejected: "bg-red-500/20 text-red-400 border-red-500/30"
    };

    return (
      <Badge className={styles[status as keyof typeof styles] || "bg-zinc-500/20 text-zinc-400"}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <div className="border-b border-zinc-800 bg-zinc-900/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard/recruiter/jobs">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white">{job?.title || "Job"} - Applicants</h1>
              <p className="text-sm text-zinc-400">
                {applicants.length} {applicants.length === 1 ? 'applicant' : 'applicants'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {applicants.length > 0 ? (
          <div className="space-y-6">
            {applicants.map((applicant) => {
              const app = applicant.application;
              const candidate = applicant.candidate;
              const analysis = analyses[app.id];

              return (
                <Card key={app.id} className="bg-zinc-900/50 border-zinc-800">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                          <UserIcon className="h-6 w-6 text-blue-500" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <CardTitle className="text-xl">{candidate.name}</CardTitle>
                            {getStatusBadge(app.status)}
                          </div>
                          <CardDescription>{candidate.title || "No title provided"}</CardDescription>
                        </div>
                      </div>
                      {app.match_score && (
                        <div className="text-right">
                          <div className="text-2xl font-bold text-cyan-500">
                            {Math.round(app.match_score * 100)}%
                          </div>
                          <div className="text-xs text-zinc-500">Match</div>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Candidate Info */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-2 text-sm text-zinc-400">
                          <Mail className="h-4 w-4" />
                          {candidate.email}
                        </div>
                        {candidate.location && (
                          <div className="flex items-center gap-2 text-sm text-zinc-400">
                            <MapPin className="h-4 w-4" />
                            {candidate.location}
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-sm text-zinc-400">
                          <Briefcase className="h-4 w-4" />
                          {candidate.experience_years} years experience
                        </div>
                        {candidate.education && (
                          <div className="flex items-center gap-2 text-sm text-zinc-400">
                            <GraduationCap className="h-4 w-4" />
                            {candidate.education}
                          </div>
                        )}
                      </div>

                      {/* Bio */}
                      {candidate.bio && (
                        <div className="p-3 rounded-lg bg-zinc-800/50 border border-zinc-700">
                          <p className="text-sm text-zinc-300">{candidate.bio}</p>
                        </div>
                      )}

                      {/* Skills */}
                      <div>
                        <p className="text-sm text-zinc-400 mb-2">Skills:</p>
                        <div className="flex flex-wrap gap-2">
                          {candidate.skills.map((skill: string, idx: number) => (
                            <Badge
                              key={idx}
                              variant="outline"
                              className="bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* AI Analysis */}
                      {analysis ? (
                        <div className="p-4 rounded-lg bg-purple-500/5 border border-purple-500/20">
                          <div className="flex items-center gap-2 mb-3">
                            <Sparkles className="h-5 w-5 text-purple-400" />
                            <h3 className="font-semibold text-purple-400">AI Analysis</h3>
                            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                              {Math.round(analysis.match_score * 100)}% Match
                            </Badge>
                          </div>

                          <div className="space-y-3">
                            {/* Strengths */}
                            {analysis.strengths.length > 0 && (
                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <CheckCircle className="h-4 w-4 text-green-500" />
                                  <p className="text-sm font-medium text-green-400">Strengths</p>
                                </div>
                                <ul className="space-y-1 ml-6">
                                  {analysis.strengths.map((strength, idx) => (
                                    <li key={idx} className="text-sm text-zinc-300">• {strength}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Concerns */}
                            {analysis.concerns.length > 0 && (
                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                                  <p className="text-sm font-medium text-yellow-400">Concerns</p>
                                </div>
                                <ul className="space-y-1 ml-6">
                                  {analysis.concerns.map((concern, idx) => (
                                    <li key={idx} className="text-sm text-zinc-300">• {concern}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Recommendation */}
                            <div className="p-3 rounded-lg bg-zinc-900/50 border border-zinc-700">
                              <p className="text-sm font-medium text-white mb-1">Recommendation:</p>
                              <p className="text-sm text-zinc-300">{analysis.recommendation}</p>
                            </div>

                            {/* Estimated Value */}
                            <div className="flex items-center gap-2 text-sm">
                              <TrendingUp className="h-4 w-4 text-blue-500" />
                              <span className="text-zinc-400">Estimated Value:</span>
                              <span className="font-semibold text-blue-400">{analysis.estimated_value}</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <Button
                          onClick={() => analyzeCandidate(app.id)}
                          disabled={analyzing === app.id}
                          className="w-full bg-purple-500 hover:bg-purple-600"
                        >
                          <Sparkles className="h-4 w-4 mr-2" />
                          {analyzing === app.id ? "Analyzing..." : "Analyze with AI"}
                        </Button>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-2 border-t border-zinc-800">
                        {app.status !== 'reviewed' && (
                          <Button
                            size="sm"
                            onClick={() => updateStatus(app.id, 'reviewed')}
                            disabled={updating === app.id}
                            className="flex-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 border border-blue-500/30"
                          >
                            Mark as Reviewed
                          </Button>
                        )}
                        {app.status !== 'accepted' && (
                          <Button
                            size="sm"
                            onClick={() => updateStatus(app.id, 'accepted')}
                            disabled={updating === app.id}
                            className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30"
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Accept
                          </Button>
                        )}
                        {app.status !== 'rejected' && (
                          <Button
                            size="sm"
                            onClick={() => updateStatus(app.id, 'rejected')}
                            disabled={updating === app.id}
                            className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30"
                          >
                            <XCircle className="h-4 w-4 mr-2" />
                            Reject
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardContent className="text-center py-12">
              <UserIcon className="h-12 w-12 text-zinc-700 mx-auto mb-3" />
              <p className="text-zinc-400 mb-2">No applicants yet</p>
              <p className="text-sm text-zinc-500">
                Applicants will appear here once they apply to this job
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
