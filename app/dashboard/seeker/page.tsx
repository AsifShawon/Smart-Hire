"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { api, User, JobSeekerProfile, Application, JobRecommendation } from "@/lib/api";
import { 
  Briefcase, 
  FileText, 
  TrendingUp, 
  Sparkles, 
  User as UserIcon,
  LogOut,
  Bell,
  BellOff
} from "lucide-react";

export default function JobSeekerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<JobSeekerProfile | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [recommendations, setRecommendations] = useState<JobRecommendation[]>([]);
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
        if (userData.user_type !== 'job_seeker') {
          router.push('/dashboard/recruiter');
          return;
        }

        setUser(userData);

        // Load profile
        const profileData = await api.getJobSeekerProfile(userData.id);
        setProfile(profileData);
        setEmailNotifications(profileData.email_notifications);

        // Load applications
        const appsData = await api.getMyApplications(userData.id);
        setApplications(appsData);

        // Load recommendations
        const recsData = await api.getJobRecommendations(userData.id, 3);
        setRecommendations(recsData);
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
    // This is a placeholder - will be implemented later
    setEmailNotifications(!emailNotifications);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="h-12 w-12 text-cyan-500 animate-pulse mx-auto mb-4" />
          <p className="text-zinc-400">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const pendingApps = applications.filter(a => a.status === 'pending').length;
  const reviewedApps = applications.filter(a => a.status === 'reviewed').length;
  const acceptedApps = applications.filter(a => a.status === 'accepted').length;

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <div className="border-b border-zinc-800 bg-zinc-900/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="h-8 w-8 text-cyan-500" />
              <div>
                <h1 className="text-2xl font-bold text-white">SmartHire</h1>
                <p className="text-sm text-zinc-400">Job Seeker Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleEmailNotifications}
                title={emailNotifications ? "Notifications On" : "Notifications Off"}
              >
                {emailNotifications ? (
                  <Bell className="h-5 w-5 text-cyan-500" />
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
            Welcome back, {user?.name}! 👋
          </h2>
          <p className="text-zinc-400">
            {profile?.title || "Complete your profile to get better job matches"}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">Total Applications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{applications.length}</div>
              <p className="text-xs text-zinc-500 mt-1">All time</p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">Pending Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-500">{pendingApps}</div>
              <p className="text-xs text-zinc-500 mt-1">Awaiting response</p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">Under Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-500">{reviewedApps}</div>
              <p className="text-xs text-zinc-500 mt-1">In progress</p>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">Accepted</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-500">{acceptedApps}</div>
              <p className="text-xs text-zinc-500 mt-1">Success!</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <Card className="bg-zinc-900/50 border-zinc-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-cyan-500" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/dashboard/seeker/profile">
                  <Button className="w-full justify-start bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20">
                    <UserIcon className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </Link>
                <Link href="/dashboard/seeker/jobs">
                  <Button className="w-full justify-start bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Browse Jobs
                  </Button>
                </Link>
                <Link href="/dashboard/seeker/applications">
                  <Button className="w-full justify-start bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/20">
                    <FileText className="h-4 w-4 mr-2" />
                    My Applications
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Profile Completeness */}
            <Card className="bg-zinc-900/50 border-zinc-800 mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  Profile Strength
                </CardTitle>
              </CardHeader>
              <CardContent>
                {profile && (
                  <>
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-zinc-400">Completeness</span>
                        <span className="text-sm font-semibold text-white">
                          {Math.round(
                            ((profile.title ? 1 : 0) +
                            (profile.skills.length > 0 ? 1 : 0) +
                            (profile.experience_years > 0 ? 1 : 0) +
                            (profile.bio ? 1 : 0) +
                            (profile.education ? 1 : 0)) / 5 * 100
                          )}%
                        </span>
                      </div>
                      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all"
                          style={{ 
                            width: `${Math.round(
                              ((profile.title ? 1 : 0) +
                              (profile.skills.length > 0 ? 1 : 0) +
                              (profile.experience_years > 0 ? 1 : 0) +
                              (profile.bio ? 1 : 0) +
                              (profile.education ? 1 : 0)) / 5 * 100
                            )}%` 
                          }}
                        />
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      {!profile.title && (
                        <p className="text-zinc-500">• Add a professional title</p>
                      )}
                      {profile.skills.length === 0 && (
                        <p className="text-zinc-500">• Add your skills</p>
                      )}
                      {!profile.bio && (
                        <p className="text-zinc-500">• Write a bio</p>
                      )}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* AI Recommendations */}
          <div className="lg:col-span-2">
            <Card className="bg-zinc-900/50 border-zinc-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  AI-Recommended Jobs
                </CardTitle>
                <CardDescription>
                  Jobs that match your profile
                </CardDescription>
              </CardHeader>
              <CardContent>
                {recommendations.length > 0 ? (
                  <div className="space-y-4">
                    {recommendations.map((rec, idx) => (
                      <div 
                        key={idx}
                        className="p-4 rounded-lg bg-zinc-800/50 border border-zinc-700 hover:border-cyan-500/50 transition-all"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="font-semibold text-white mb-1">{rec.job.title}</h3>
                            <p className="text-sm text-zinc-400">{rec.job.company}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-cyan-500">
                              {Math.round(rec.match_score * 100)}%
                            </div>
                            <div className="text-xs text-zinc-500">Match</div>
                          </div>
                        </div>
                        <p className="text-sm text-zinc-500 mb-3">{rec.reason}</p>
                        <div className="flex items-center gap-2">
                          <Link href="/dashboard/seeker/jobs" className="flex-1">
                            <Button size="sm" className="w-full bg-cyan-500 hover:bg-cyan-600">
                              View Details
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                    <Link href="/dashboard/seeker/jobs">
                      <Button variant="outline" className="w-full border-zinc-700 hover:border-cyan-500/50">
                        View All Jobs
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Briefcase className="h-12 w-12 text-zinc-700 mx-auto mb-3" />
                    <p className="text-zinc-500 mb-4">
                      Complete your profile to get personalized recommendations
                    </p>
                    <Link href="/dashboard/seeker/profile">
                      <Button className="bg-cyan-500 hover:bg-cyan-600">
                        Complete Profile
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
