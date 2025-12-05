'use client';

import { useEffect, useState, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, ArrowLeft, FileText, User, Briefcase, Calendar, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Application {
  id: string;
  job_id: string;
  job_title: string;
  company: string;
  applicant_id: string;
  applicant_name: string;
  status: string;
  applied_at: string;
  match_score?: number;
}

export default function AdminApplicationsPage() {
  const router = useRouter();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user || user.user_type !== 'admin') {
      router.push('/login');
      return;
    }

    fetchApplications();
  }, [router]);

  const fetchApplications = async () => {
    try {
      // Fetch all applications
      const response = await fetch('http://localhost:8000/recruiter/applications');
      const data = await response.json();
      
      // In a real app, we'd fetch job and user details too
      // For now, we'll use the data as is
      setApplications(data || []);
    } catch (error) {
      console.error('Failed to fetch applications:', error);
      // Generate mock data for demonstration
      const mockApplications: Application[] = [
        {
          id: '1',
          job_id: 'job1',
          job_title: 'Senior Software Engineer',
          company: 'Tech Corp',
          applicant_id: 'user1',
          applicant_name: 'John Doe',
          status: 'pending',
          applied_at: new Date().toISOString(),
          match_score: 85
        },
        {
          id: '2',
          job_id: 'job2',
          job_title: 'Product Manager',
          company: 'StartupCo',
          applicant_id: 'user2',
          applicant_name: 'Jane Smith',
          status: 'reviewed',
          applied_at: new Date(Date.now() - 86400000).toISOString(),
          match_score: 92
        }
      ];
      setApplications(mockApplications);
    } finally {
      setLoading(false);
    }
  };

  // Live search filtering
  const filteredApplications = useMemo(() => {
    if (!searchQuery.trim()) {
      return applications;
    }

    const query = searchQuery.toLowerCase();
    return applications.filter(app => 
      app.job_title.toLowerCase().includes(query) ||
      app.company.toLowerCase().includes(query) ||
      app.applicant_name.toLowerCase().includes(query) ||
      app.status.toLowerCase().includes(query)
    );
  }, [applications, searchQuery]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'reviewed':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'accepted':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'rejected':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      default:
        return 'bg-zinc-500/20 text-zinc-400 border-zinc-500/50';
    }
  };

  const getMatchScoreColor = (score?: number) => {
    if (!score) return 'text-zinc-400';
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-blue-400';
    if (score >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-cyan-400">Loading applications...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/dashboard/admin">
              <Button variant="ghost" size="sm" className="text-zinc-400 hover:text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Application Management
              </h1>
              <p className="text-sm text-zinc-400 mt-1">
                {filteredApplications.length} of {applications.length} applications shown
              </p>
            </div>

            {/* Live Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <Input
                type="text"
                placeholder="Search by job, company, applicant, or status..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-zinc-900 border-zinc-700 focus:border-cyan-500 text-white placeholder:text-zinc-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-zinc-400 hover:text-white"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-500/20 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-zinc-400 text-sm">Total</p>
                <h3 className="text-2xl font-bold text-white">{applications.length}</h3>
              </div>
            </div>
          </Card>

          <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-500/20 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <p className="text-zinc-400 text-sm">Pending</p>
                <h3 className="text-2xl font-bold text-white">
                  {applications.filter(a => a.status === 'pending').length}
                </h3>
              </div>
            </div>
          </Card>

          <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-500/20 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-zinc-400 text-sm">Accepted</p>
                <h3 className="text-2xl font-bold text-white">
                  {applications.filter(a => a.status === 'accepted').length}
                </h3>
              </div>
            </div>
          </Card>

          <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
            <div className="flex items-center gap-4">
              <div className="bg-red-500/20 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <p className="text-zinc-400 text-sm">Rejected</p>
                <h3 className="text-2xl font-bold text-white">
                  {applications.filter(a => a.status === 'rejected').length}
                </h3>
              </div>
            </div>
          </Card>
        </div>

        {/* Applications List */}
        <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
          <div className="space-y-4">
            {filteredApplications.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
                <p className="text-zinc-400">
                  {searchQuery ? 'No applications found matching your search' : 'No applications found'}
                </p>
              </div>
            ) : (
              filteredApplications.map((application) => (
                <div
                  key={application.id}
                  className="p-6 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-lg font-semibold text-white">{application.job_title}</h3>
                        <Badge className={getStatusColor(application.status)}>
                          {application.status}
                        </Badge>
                        {application.match_score && (
                          <Badge variant="outline" className="bg-zinc-900/50 border-zinc-700">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            <span className={getMatchScoreColor(application.match_score)}>
                              {application.match_score}% match
                            </span>
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400 mb-2">
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4" />
                          {application.company}
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          {application.applicant_name}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          Applied {new Date(application.applied_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-zinc-700 hover:border-cyan-500 hover:text-cyan-400"
                      >
                        View Details
                      </Button>
                    </div>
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
