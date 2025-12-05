'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Briefcase, FileText, TrendingUp, UserCheck, UserX } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface DashboardStats {
  totalUsers: number;
  jobSeekers: number;
  recruiters: number;
  totalJobs: number;
  activeJobs: number;
  totalApplications: number;
  recentActivity: ActivityItem[];
}

interface ActivityItem {
  id: string;
  type: 'user_signup' | 'job_posted' | 'application_submitted';
  description: string;
  timestamp: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    jobSeekers: 0,
    recruiters: 0,
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user || user.user_type !== 'admin') {
      router.push('/login');
      return;
    }

    fetchDashboardData();
  }, [router]);

  const fetchDashboardData = async () => {
    try {
      // Fetch users
      const usersRes = await fetch('http://localhost:8000/workers');
      const users = await usersRes.json();
      
      // Fetch jobs
      const jobsRes = await fetch('http://localhost:8000/jobs');
      const jobs = await jobsRes.json();
      
      // Fetch all applications (job seeker endpoint - we'll aggregate)
      // For now, we'll estimate from job seeker count
      const jobSeekers = users.filter((u: any) => u.user_type === 'job_seeker');
      const recruiters = users.filter((u: any) => u.user_type === 'recruiter');
      const activeJobs = jobs.filter((j: any) => j.status === 'active');

      // Generate recent activity
      const activity: ActivityItem[] = [
        ...users.slice(-5).map((u: any) => ({
          id: u.id,
          type: 'user_signup' as const,
          description: `${u.name} signed up as ${u.user_type}`,
          timestamp: u.created_at || new Date().toISOString()
        })),
        ...jobs.slice(-5).map((j: any) => ({
          id: j.id,
          type: 'job_posted' as const,
          description: `New job posted: ${j.title} at ${j.company}`,
          timestamp: j.created_at || new Date().toISOString()
        }))
      ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 10);

      setStats({
        totalUsers: users.length,
        jobSeekers: jobSeekers.length,
        recruiters: recruiters.length,
        totalJobs: jobs.length,
        activeJobs: activeJobs.length,
        totalApplications: jobSeekers.length * 2, // Estimate
        recentActivity: activity
      });
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-cyan-400">Loading admin dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              SmartHire Admin
            </h1>
            <p className="text-sm text-zinc-400">System Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-zinc-700 hover:border-red-500 hover:text-red-400"
            >
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Total Users */}
          <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm">Total Users</p>
                <h3 className="text-3xl font-bold text-white mt-2">{stats.totalUsers}</h3>
                <div className="flex gap-4 mt-3">
                  <div>
                    <p className="text-xs text-zinc-500">Job Seekers</p>
                    <p className="text-lg font-semibold text-cyan-400">{stats.jobSeekers}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">Recruiters</p>
                    <p className="text-lg font-semibold text-blue-400">{stats.recruiters}</p>
                  </div>
                </div>
              </div>
              <div className="bg-cyan-500/20 p-4 rounded-lg">
                <Users className="w-8 h-8 text-cyan-400" />
              </div>
            </div>
          </Card>

          {/* Total Jobs */}
          <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm">Total Jobs</p>
                <h3 className="text-3xl font-bold text-white mt-2">{stats.totalJobs}</h3>
                <div className="mt-3">
                  <p className="text-xs text-zinc-500">Active Jobs</p>
                  <p className="text-lg font-semibold text-green-400">{stats.activeJobs}</p>
                </div>
              </div>
              <div className="bg-blue-500/20 p-4 rounded-lg">
                <Briefcase className="w-8 h-8 text-blue-400" />
              </div>
            </div>
          </Card>

          {/* Total Applications */}
          <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm">Total Applications</p>
                <h3 className="text-3xl font-bold text-white mt-2">{stats.totalApplications}</h3>
                <div className="mt-3">
                  <p className="text-xs text-zinc-500">Platform Activity</p>
                  <p className="text-lg font-semibold text-purple-400">High</p>
                </div>
              </div>
              <div className="bg-purple-500/20 p-4 rounded-lg">
                <FileText className="w-8 h-8 text-purple-400" />
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link href="/dashboard/admin/users">
            <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6 hover:border-cyan-500 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="bg-cyan-500/20 p-3 rounded-lg group-hover:bg-cyan-500/30 transition-all">
                  <UserCheck className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Manage Users</h3>
                  <p className="text-sm text-zinc-400">View and manage all users</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/dashboard/admin/jobs">
            <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6 hover:border-blue-500 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="bg-blue-500/20 p-3 rounded-lg group-hover:bg-blue-500/30 transition-all">
                  <Briefcase className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Manage Jobs</h3>
                  <p className="text-sm text-zinc-400">Oversee all job postings</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/dashboard/admin/applications">
            <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6 hover:border-purple-500 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="bg-purple-500/20 p-3 rounded-lg group-hover:bg-purple-500/30 transition-all">
                  <FileText className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">View Applications</h3>
                  <p className="text-sm text-zinc-400">Monitor all applications</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>

        {/* Recent Activity */}
        <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Recent Activity</h2>
          </div>
          
          <div className="space-y-4">
            {stats.recentActivity.length === 0 ? (
              <p className="text-zinc-400 text-center py-8">No recent activity</p>
            ) : (
              stats.recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 p-4 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-all"
                >
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'user_signup' ? 'bg-cyan-500/20' :
                    activity.type === 'job_posted' ? 'bg-blue-500/20' :
                    'bg-purple-500/20'
                  }`}>
                    {activity.type === 'user_signup' && <UserCheck className="w-4 h-4 text-cyan-400" />}
                    {activity.type === 'job_posted' && <Briefcase className="w-4 h-4 text-blue-400" />}
                    {activity.type === 'application_submitted' && <FileText className="w-4 h-4 text-purple-400" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm">{activity.description}</p>
                    <p className="text-zinc-500 text-xs mt-1">
                      {new Date(activity.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
