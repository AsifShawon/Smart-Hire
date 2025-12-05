"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, User } from "@/lib/api";
import { ArrowLeft, Save, Plus, X, Sparkles } from "lucide-react";

export default function PostJobPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [message, setMessage] = useState("");
  const [newSkill, setNewSkill] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    experience_required: 0,
    description: "",
    salary_range: "",
    required_skills: [] as string[]
  });

  useEffect(() => {
    const checkUser = () => {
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
      setLoading(false);
    };

    checkUser();
  }, [router]);

  const addSkill = () => {
    if (!newSkill.trim()) return;
    
    if (!formData.required_skills.includes(newSkill.trim())) {
      setFormData({
        ...formData,
        required_skills: [...formData.required_skills, newSkill.trim()]
      });
    }
    setNewSkill("");
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData({
      ...formData,
      required_skills: formData.required_skills.filter(s => s !== skillToRemove)
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    // Validation
    if (!formData.title.trim()) {
      setMessage("Please enter a job title");
      return;
    }
    if (formData.required_skills.length === 0) {
      setMessage("Please add at least one required skill");
      return;
    }

    setPosting(true);
    setMessage("");

    try {
      await api.createJob(user.id, formData);
      setMessage("Job posted successfully!");
      
      // Redirect after short delay
      setTimeout(() => {
        router.push('/dashboard/recruiter/jobs');
      }, 1500);
    } catch (error: any) {
      setMessage(error.message || "Failed to post job");
    } finally {
      setPosting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="h-12 w-12 text-blue-500 animate-pulse mx-auto mb-4" />
          <p className="text-zinc-400">Loading...</p>
        </div>
      </div>
    );
  }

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
            <div>
              <h1 className="text-2xl font-bold text-white">Post a New Job</h1>
              <p className="text-sm text-zinc-400">Find the perfect candidates for your opening</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {message && (
          <div className={`mb-6 p-4 rounded-lg ${
            message.includes('success') 
              ? 'bg-green-500/10 border border-green-500/20 text-green-400' 
              : 'bg-red-500/10 border border-red-500/20 text-red-400'
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle>Job Details</CardTitle>
              <CardDescription>Basic information about the position</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm text-zinc-400 mb-2 block">
                  Job Title <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  placeholder="e.g., Senior Full Stack Developer"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="bg-zinc-800/50 border-zinc-700"
                />
              </div>

              <div>
                <label className="text-sm text-zinc-400 mb-2 block">Location</label>
                <Input
                  type="text"
                  placeholder="e.g., San Francisco, CA or Remote"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                  className="bg-zinc-800/50 border-zinc-700"
                />
              </div>

              <div>
                <label className="text-sm text-zinc-400 mb-2 block">Experience Required (years)</label>
                <Input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={formData.experience_required}
                  onChange={(e) => setFormData({ ...formData, experience_required: parseInt(e.target.value) || 0 })}
                  required
                  className="bg-zinc-800/50 border-zinc-700"
                />
              </div>

              <div>
                <label className="text-sm text-zinc-400 mb-2 block">Salary Range (optional)</label>
                <Input
                  type="text"
                  placeholder="e.g., $120k - $180k"
                  value={formData.salary_range}
                  onChange={(e) => setFormData({ ...formData, salary_range: e.target.value })}
                  className="bg-zinc-800/50 border-zinc-700"
                />
              </div>
            </CardContent>
          </Card>

          {/* Required Skills */}
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle>Required Skills <span className="text-red-500">*</span></CardTitle>
              <CardDescription>Skills needed for this position</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Add a required skill (e.g., React, Python)"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                    className="bg-zinc-800/50 border-zinc-700"
                  />
                  <Button type="button" onClick={addSkill} className="bg-blue-500 hover:bg-blue-600">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {formData.required_skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="hover:text-blue-300 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                {formData.required_skills.length === 0 && (
                  <p className="text-sm text-zinc-500">No skills added yet</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Job Description */}
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle>Job Description</CardTitle>
              <CardDescription>Detailed description of the role and responsibilities</CardDescription>
            </CardHeader>
            <CardContent>
              <textarea
                placeholder="Describe the role, responsibilities, requirements, benefits, and what makes this opportunity great..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                className="w-full min-h-[200px] p-3 rounded-lg bg-zinc-800/50 border border-zinc-700 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </CardContent>
          </Card>

          {/* Submit Buttons */}
          <div className="flex gap-3">
            <Link href="/dashboard/recruiter" className="flex-1">
              <Button type="button" variant="outline" className="w-full border-zinc-700">
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              disabled={posting}
              className="flex-1 bg-blue-500 hover:bg-blue-600"
            >
              <Save className="h-4 w-4 mr-2" />
              {posting ? "Posting..." : "Post Job"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
