"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { api, User, Job } from "@/lib/api";
import { 
  ArrowLeft, 
  Sparkles, 
  MapPin, 
  Briefcase, 
  Users,
  Eye,
  Edit,
  ToggleLeft,
  ToggleRight
} from "lucide-react";

export default function ManageJobsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applicantCounts, setApplicantCounts] = useState<{ [key: string]: number }>({});
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState<string | null>(null);

  useEffect(() => {
    const loadJobs = async () => {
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

        // Load jobs
        const jobsData = await api.getRecruiterJobs(userData.id);
        setJobs(jobsData);

        // Load applicant counts
        const counts: { [key: string]: number } = {};
        for (const job of jobsData) {
          try {
            const applicants = await api.getJobApplicants(job.id);
            counts[job.id] = applicants.length;
          } catch (error) {
            counts[job.id] = 0;
          }
        }
        setApplicantCounts(counts);
      } catch (error) {
        console.error('Failed to load jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, [router]);

  const toggleJobStatus = async (jobId: string, currentStatus: string) => {
    setToggling(jobId);
    try {
      const newStatus = currentStatus === 'active' ? 'closed' : 'active';
      await api.updateJob(jobId, { status: newStatus });
      
      // Update local state
      setJobs(jobs.map(job => 
        job.id === jobId ? { ...job, status: newStatus } : job
      ));
    } catch (error: any) {
      alert(error.message || "Failed to update job status");
    } finally {
      setToggling(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="h-12 w-12 text-blue-500 animate-pulse mx-auto mb-4" />
          <p className="text-zinc-400">Loading jobs...</p>
        </div>
      </div>
    );
  }

  const activeJobs = jobs.filter(j => j.status === 'active');
  const closedJobs = jobs.filter(j => j.status === 'closed');

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <div className="border-b border-zinc-800 bg-zinc-900/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard/recruiter">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white">Manage Jobs</h1>
              <p className="text-sm text-zinc-400">View and manage your job postings</p>
            </div>
            <Link href="/dashboard/recruiter/post-job">
              <Button className="bg-blue-500 hover:bg-blue-600">
                Post New Job
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-white mb-1">{jobs.length}</div>
              <div className="text-sm text-zinc-400">Total Jobs</div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-500 mb-1">{activeJobs.length}</div>
              <div className="text-sm text-zinc-400">Active Jobs</div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-500 mb-1">
                {Object.values(applicantCounts).reduce((sum, count) => sum + count, 0)}
              </div>
              <div className="text-sm text-zinc-400">Total Applicants</div>
            </CardContent>
          </Card>
        </div>

        {/* Active Jobs */}
        {activeJobs.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Active Jobs</h2>
            <div className="space-y-4">
              {activeJobs.map((job) => (
                <Card key={job.id} className="bg-zinc-900/50 border-zinc-800 hover:border-blue-500/50 transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-xl">{job.title}</CardTitle>
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                            Active
                          </Badge>
                        </div>
                        <CardDescription>{job.company}</CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-blue-500" />
                        <span className="text-2xl font-bold text-white">
                          {applicantCounts[job.id] || 0}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-6 text-sm text-zinc-400">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" />
                          {job.experience_required}+ years
                        </div>
                      </div>

                      <p className="text-sm text-zinc-300 line-clamp-2">{job.description}</p>

                      <div className="flex flex-wrap gap-2">
                        {job.required_skills.slice(0, 5).map((skill, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="bg-blue-500/10 border-blue-500/30 text-blue-400"
                          >
                            {skill}
                          </Badge>
                        ))}
                        {job.required_skills.length > 5 && (
                          <Badge variant="outline" className="bg-zinc-800/50 border-zinc-700 text-zinc-400">
                            +{job.required_skills.length - 5} more
                          </Badge>
                        )}
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Link href={`/dashboard/recruiter/applicants/${job.id}`} className="flex-1">
                          <Button size="sm" className="w-full bg-blue-500 hover:bg-blue-600">
                            <Eye className="h-4 w-4 mr-2" />
                            View Applicants ({applicantCounts[job.id] || 0})
                          </Button>
                        </Link>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleJobStatus(job.id, job.status)}
                          disabled={toggling === job.id}
                          className="border-zinc-700"
                        >
                          {toggling === job.id ? (
                            "..."
                          ) : (
                            <>
                              <ToggleLeft className="h-4 w-4 mr-2" />
                              Close
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Closed Jobs */}
        {closedJobs.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Closed Jobs</h2>
            <div className="space-y-4">
              {closedJobs.map((job) => (
                <Card key={job.id} className="bg-zinc-900/50 border-zinc-800 opacity-75">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-xl">{job.title}</CardTitle>
                          <Badge className="bg-zinc-700/50 text-zinc-400 border-zinc-600">
                            Closed
                          </Badge>
                        </div>
                        <CardDescription>{job.company}</CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-zinc-500" />
                        <span className="text-xl font-bold text-zinc-400">
                          {applicantCounts[job.id] || 0}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Link href={`/dashboard/recruiter/applicants/${job.id}`} className="flex-1">
                        <Button size="sm" variant="outline" className="w-full border-zinc-700">
                          <Eye className="h-4 w-4 mr-2" />
                          View Applicants
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toggleJobStatus(job.id, job.status)}
                        disabled={toggling === job.id}
                        className="border-zinc-700"
                      >
                        {toggling === job.id ? (
                          "..."
                        ) : (
                          <>
                            <ToggleRight className="h-4 w-4 mr-2" />
                            Reopen
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {jobs.length === 0 && (
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardContent className="text-center py-12">
              <Briefcase className="h-12 w-12 text-zinc-700 mx-auto mb-3" />
              <p className="text-zinc-400 mb-2">No job postings yet</p>
              <p className="text-sm text-zinc-500 mb-4">
                Create your first job posting to start receiving applications
              </p>
              <Link href="/dashboard/recruiter/post-job">
                <Button className="bg-blue-500 hover:bg-blue-600">
                  Post Your First Job
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
