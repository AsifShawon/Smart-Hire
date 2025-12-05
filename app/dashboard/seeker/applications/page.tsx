"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { api, User, Application, Job } from "@/lib/api";
import { 
  ArrowLeft, 
  FileText, 
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Sparkles
} from "lucide-react";

export default function ApplicationsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [jobs, setJobs] = useState<{ [key: string]: Job }>({});
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const userStr = localStorage.getItem('user');
        if (!userStr) {
          router.push('/login');
          return;
        }

        const userData = JSON.parse(userStr);
        if (userData.user_type !== 'job_seeker') {
          router.push('/dashboard/recruiter');
          return;
        }

        setUser(userData);

        // Load applications
        const appsData = await api.getMyApplications(userData.id);
        setApplications(appsData);

        // Load job details for each application
        const allJobs = await api.browseJobs();
        const jobsMap: { [key: string]: Job } = {};
        allJobs.forEach(job => {
          jobsMap[job.id] = job;
        });
        setJobs(jobsMap);
      } catch (error) {
        console.error('Failed to load applications:', error);
      } finally {
        setLoading(false);
      }
    };

    loadApplications();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="h-12 w-12 text-cyan-500 animate-pulse mx-auto mb-4" />
          <p className="text-zinc-400">Loading applications...</p>
        </div>
      </div>
    );
  }

  const filteredApplications = filter === "all" 
    ? applications 
    : applications.filter(app => app.status === filter);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'reviewed':
        return <Eye className="h-5 w-5 text-blue-500" />;
      case 'accepted':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <FileText className="h-5 w-5 text-zinc-500" />;
    }
  };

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === 'pending').length,
    reviewed: applications.filter(a => a.status === 'reviewed').length,
    accepted: applications.filter(a => a.status === 'accepted').length,
    rejected: applications.filter(a => a.status === 'rejected').length
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <div className="border-b border-zinc-800 bg-zinc-900/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard/seeker">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white">My Applications</h1>
              <p className="text-sm text-zinc-400">Track your job application status</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card 
            className={`bg-zinc-900/50 border-zinc-800 cursor-pointer hover:border-cyan-500/50 transition-all ${
              filter === "all" ? "border-cyan-500" : ""
            }`}
            onClick={() => setFilter("all")}
          >
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-white mb-1">{stats.total}</div>
              <div className="text-xs text-zinc-400">Total</div>
            </CardContent>
          </Card>

          <Card 
            className={`bg-zinc-900/50 border-zinc-800 cursor-pointer hover:border-yellow-500/50 transition-all ${
              filter === "pending" ? "border-yellow-500" : ""
            }`}
            onClick={() => setFilter("pending")}
          >
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-500 mb-1">{stats.pending}</div>
              <div className="text-xs text-zinc-400">Pending</div>
            </CardContent>
          </Card>

          <Card 
            className={`bg-zinc-900/50 border-zinc-800 cursor-pointer hover:border-blue-500/50 transition-all ${
              filter === "reviewed" ? "border-blue-500" : ""
            }`}
            onClick={() => setFilter("reviewed")}
          >
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-500 mb-1">{stats.reviewed}</div>
              <div className="text-xs text-zinc-400">Reviewed</div>
            </CardContent>
          </Card>

          <Card 
            className={`bg-zinc-900/50 border-zinc-800 cursor-pointer hover:border-green-500/50 transition-all ${
              filter === "accepted" ? "border-green-500" : ""
            }`}
            onClick={() => setFilter("accepted")}
          >
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-500 mb-1">{stats.accepted}</div>
              <div className="text-xs text-zinc-400">Accepted</div>
            </CardContent>
          </Card>

          <Card 
            className={`bg-zinc-900/50 border-zinc-800 cursor-pointer hover:border-red-500/50 transition-all ${
              filter === "rejected" ? "border-red-500" : ""
            }`}
            onClick={() => setFilter("rejected")}
          >
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-red-500 mb-1">{stats.rejected}</div>
              <div className="text-xs text-zinc-400">Rejected</div>
            </CardContent>
          </Card>
        </div>

        {/* Applications List */}
        <div className="space-y-4">
          {filteredApplications.length > 0 ? (
            filteredApplications.map((app) => {
              const job = jobs[app.job_id];
              
              return (
                <Card key={app.id} className="bg-zinc-900/50 border-zinc-800">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        {getStatusIcon(app.status)}
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-1">
                            {job?.title || "Loading..."}
                          </CardTitle>
                          <CardDescription>
                            {job?.company || "Company"}
                          </CardDescription>
                        </div>
                      </div>
                      {getStatusBadge(app.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-6 text-sm text-zinc-400">
                        <div>
                          <span className="text-zinc-500">Applied:</span>{" "}
                          {formatDate(app.applied_at)}
                        </div>
                        {app.match_score !== null && app.match_score !== undefined && (
                          <div className="flex items-center gap-2">
                            <span className="text-zinc-500">Match Score:</span>
                            <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                              {Math.round(app.match_score * 100)}%
                            </Badge>
                          </div>
                        )}
                      </div>

                      {app.cover_letter && (
                        <div className="p-3 rounded-lg bg-zinc-800/50 border border-zinc-700">
                          <p className="text-sm text-zinc-400 mb-1">Cover Letter:</p>
                          <p className="text-sm text-zinc-300">{app.cover_letter}</p>
                        </div>
                      )}

                      {job && (
                        <div className="flex flex-wrap gap-2">
                          {job.required_skills.slice(0, 5).map((skill, idx) => (
                            <Badge
                              key={idx}
                              variant="outline"
                              className="bg-zinc-800/50 border-zinc-700 text-zinc-400 text-xs"
                            >
                              {skill}
                            </Badge>
                          ))}
                          {job.required_skills.length > 5 && (
                            <Badge
                              variant="outline"
                              className="bg-zinc-800/50 border-zinc-700 text-zinc-400 text-xs"
                            >
                              +{job.required_skills.length - 5} more
                            </Badge>
                          )}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <Card className="bg-zinc-900/50 border-zinc-800">
              <CardContent className="text-center py-12">
                <FileText className="h-12 w-12 text-zinc-700 mx-auto mb-3" />
                <p className="text-zinc-400 mb-2">
                  {filter === "all" 
                    ? "No applications yet" 
                    : `No ${filter} applications`}
                </p>
                <p className="text-sm text-zinc-500 mb-4">
                  Start applying to jobs to see them here
                </p>
                <Link href="/dashboard/seeker/jobs">
                  <Button className="bg-cyan-500 hover:bg-cyan-600">
                    Browse Jobs
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
