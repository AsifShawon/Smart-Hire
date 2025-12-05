"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { api, User, Job, JobRecommendation } from "@/lib/api";
import { 
  ArrowLeft, 
  Sparkles, 
  MapPin, 
  Briefcase, 
  DollarSign,
  Search,
  Filter
} from "lucide-react";

export default function JobBrowsePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [recommendations, setRecommendations] = useState<JobRecommendation[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState<string | null>(null);
  const [showRecommendations, setShowRecommendations] = useState(true);

  useEffect(() => {
    const loadJobs = async () => {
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

        // Load all jobs
        const jobsData = await api.browseJobs();
        setAllJobs(jobsData);
        setFilteredJobs(jobsData);

        // Load AI recommendations
        const recsData = await api.getJobRecommendations(userData.id, 10);
        setRecommendations(recsData);
      } catch (error) {
        console.error('Failed to load jobs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, [router]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredJobs(allJobs);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredJobs(
        allJobs.filter(
          job =>
            job.title.toLowerCase().includes(query) ||
            job.company.toLowerCase().includes(query) ||
            job.location.toLowerCase().includes(query) ||
            job.required_skills.some(skill => skill.toLowerCase().includes(query))
        )
      );
    }
  }, [searchQuery, allJobs]);

  const handleApply = async (jobId: string) => {
    if (!user) return;

    setApplying(jobId);
    try {
      await api.applyForJob(user.id, jobId, undefined);
      alert("Application submitted successfully!");
    } catch (error: any) {
      alert(error.message || "Failed to apply");
    } finally {
      setApplying(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="h-12 w-12 text-cyan-500 animate-pulse mx-auto mb-4" />
          <p className="text-zinc-400">Loading jobs...</p>
        </div>
      </div>
    );
  }

  const jobsToDisplay = showRecommendations && recommendations.length > 0 
    ? recommendations.map(r => r.job)
    : filteredJobs;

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
              <h1 className="text-2xl font-bold text-white">Browse Jobs</h1>
              <p className="text-sm text-zinc-400">
                {showRecommendations && recommendations.length > 0
                  ? "AI-recommended jobs based on your profile"
                  : "All available job opportunities"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <Input
                type="text"
                placeholder="Search by title, company, location, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-zinc-900/50 border-zinc-700"
              />
            </div>
            <Button
              variant={showRecommendations ? "default" : "outline"}
              onClick={() => setShowRecommendations(!showRecommendations)}
              className={showRecommendations ? "bg-purple-500 hover:bg-purple-600" : "border-zinc-700"}
              disabled={recommendations.length === 0}
            >
              <Sparkles className="h-4 w-4 mr-2" />
              AI Matches
            </Button>
          </div>

          {showRecommendations && recommendations.length === 0 && (
            <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm">
              Complete your profile to get AI-powered job recommendations
            </div>
          )}
        </div>

        {/* Job Listings */}
        <div className="space-y-4">
          {jobsToDisplay.length > 0 ? (
            jobsToDisplay.map((job) => {
              const recommendation = recommendations.find(r => r.job.id === job.id);
              
              return (
                <Card key={job.id} className="bg-zinc-900/50 border-zinc-800 hover:border-cyan-500/50 transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-xl">{job.title}</CardTitle>
                          {recommendation && (
                            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                              {Math.round(recommendation.match_score * 100)}% Match
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="text-base">{job.company}</CardDescription>
                      </div>
                      <Button
                        onClick={() => handleApply(job.id)}
                        disabled={applying === job.id}
                        className="bg-cyan-500 hover:bg-cyan-600"
                      >
                        {applying === job.id ? "Applying..." : "Apply Now"}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Job Details */}
                      <div className="flex flex-wrap gap-4 text-sm text-zinc-400">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" />
                          {job.experience_required}+ years
                        </div>
                        {job.salary_range && (
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            {job.salary_range}
                          </div>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-sm text-zinc-300">{job.description}</p>

                      {/* Required Skills */}
                      <div>
                        <p className="text-sm text-zinc-400 mb-2">Required Skills:</p>
                        <div className="flex flex-wrap gap-2">
                          {job.required_skills.map((skill, idx) => (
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

                      {/* AI Recommendation Reason */}
                      {recommendation && (
                        <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
                          <div className="flex items-start gap-2">
                            <Sparkles className="h-4 w-4 text-purple-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-medium text-purple-400 mb-1">Why this job?</p>
                              <p className="text-sm text-zinc-300">{recommendation.reason}</p>
                            </div>
                          </div>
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
                <Briefcase className="h-12 w-12 text-zinc-700 mx-auto mb-3" />
                <p className="text-zinc-400 mb-2">No jobs found</p>
                <p className="text-sm text-zinc-500">
                  {searchQuery 
                    ? "Try adjusting your search" 
                    : "Check back later for new opportunities"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
