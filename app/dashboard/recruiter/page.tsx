"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { api, User, Job } from "@/lib/api";
import { 
  Briefcase, 
  Users, 
  TrendingUp, 
  Sparkles, 
  Plus,
  LogOut,
  Bell,
  BellOff
} from "lucide-react";

export default function RecruiterDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applicantCounts, setApplicantCounts] = useState<{ [key: string]: number }>({});
  const [loading, setLoading] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Get user from localStorage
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

        // Load recruiter's jobs
        const jobsData = await api.getRecruiterJobs(userData.id);
        setJobs(jobsData);

        // Load applicant counts for each job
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
        console.error('Failed to load dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  const toggleEmailNotifications = () => {
    setEmailNotifications(!emailNotifications);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="h-12 w-12 text-blue-500 animate-pulse mx-auto mb-4" />
          <p className="text-zinc-400">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const activeJobs = jobs.filter(j => j.status === 'active').length;
  const totalApplicants = Object.values(applicantCounts).reduce((sum, count) => sum + count, 0);

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <div className="border-b border-zinc-800 bg-zinc-900/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="h-8 w-8 text-blue-500" />
              <div>
                <h1 className="text-2xl font-bold text-white">SmartHire</h1>
                <p className="text-sm text-zinc-400">Recruiter Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleEmailNotifications}
                title={emailNotifications ? "Notifications On (Coming Soon)" : "Notifications Off"}
              >
                {emailNotifications ? (
                  <Bell className="h-5 w-5 text-blue-500" />
                ) : (
                  <BellOff className="h-5 w-5 text-zinc-500" />
                )}
              </Button>
              <span className="text-sm text-zinc-400">{user?.name}</span>
              <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Welcome back, {user?.name}! 🎯
          </h2>
          <p className="text-zinc-400">
            Manage your job postings and find the perfect candidates
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">Total Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{jobs.length}</div>
              <p className="text-xs text-zinc-500 mt-1">{activeJobs} active</p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">Total Applicants</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-500">{totalApplicants}</div>
              <p className="text-xs text-zinc-500 mt-1">Across all jobs</p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">Avg. Applicants/Job</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-500">
                {jobs.length > 0 ? Math.round(totalApplicants / jobs.length) : 0}
              </div>
              <p className="text-xs text-zinc-500 mt-1">Applications per posting</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <Card className="bg-zinc-900/50 border-zinc-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-500" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/dashboard/recruiter/post-job">
                  <Button className="w-full justify-start bg-blue-500 hover:bg-blue-600">
                    <Plus className="h-4 w-4 mr-2" />
                    Post New Job
                  </Button>
                </Link>
                <Link href="/dashboard/recruiter/jobs">
                  <Button className="w-full justify-start bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Manage Jobs
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Active Job Postings */}
          <div className="lg:col-span-2">
            <Card className="bg-zinc-900/50 border-zinc-800">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-cyan-500" />
                      Active Job Postings
                    </CardTitle>
                    <CardDescription>
                      Your currently active positions
                    </CardDescription>
                  </div>
                  <Link href="/dashboard/recruiter/jobs">
                    <Button variant="outline" size="sm" className="border-zinc-700">
                      View All
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {jobs.filter(j => j.status === 'active').length > 0 ? (
                  <div className="space-y-4">
                    {jobs.filter(j => j.status === 'active').slice(0, 3).map((job) => (
                      <div 
                        key={job.id}
                        className="p-4 rounded-lg bg-zinc-800/50 border border-zinc-700 hover:border-blue-500/50 transition-all"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="font-semibold text-white mb-1">{job.title}</h3>
                            <p className="text-sm text-zinc-400">{job.location}</p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4 text-blue-500" />
                              <span className="text-lg font-bold text-white">
                                {applicantCounts[job.id] || 0}
                              </span>
                            </div>
                            <div className="text-xs text-zinc-500">Applicants</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link 
                            href={`/dashboard/recruiter/applicants/${job.id}`}
                            className="flex-1"
                          >
                            <Button size="sm" className="w-full bg-blue-500 hover:bg-blue-600">
                              View Applicants
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Briefcase className="h-12 w-12 text-zinc-700 mx-auto mb-3" />
                    <p className="text-zinc-500 mb-4">
                      No active job postings yet
                    </p>
                    <Link href="/dashboard/recruiter/post-job">
                      <Button className="bg-blue-500 hover:bg-blue-600">
                        <Plus className="h-4 w-4 mr-2" />
                        Post Your First Job
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
