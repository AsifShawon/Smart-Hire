"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, User, JobSeekerProfile } from "@/lib/api";
import { ArrowLeft, Save, Sparkles, Plus, X } from "lucide-react";

export default function ProfileEditPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<JobSeekerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [newSkill, setNewSkill] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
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
        const profileData = await api.getJobSeekerProfile(userData.id);
        setProfile(profileData);
      } catch (error) {
        console.error('Failed to load profile:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [router]);

  const handleSave = async () => {
    if (!user || !profile) return;

    setSaving(true);
    setMessage("");

    try {
      await api.updateJobSeekerProfile(user.id, {
        title: profile.title,
        skills: profile.skills,
        experience_years: profile.experience_years,
        location: profile.location,
        bio: profile.bio,
        education: profile.education
      });

      setMessage("Profile updated successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (error: any) {
      setMessage(error.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const addSkill = () => {
    if (!newSkill.trim() || !profile) return;
    
    if (!profile.skills.includes(newSkill.trim())) {
      setProfile({
        ...profile,
        skills: [...profile.skills, newSkill.trim()]
      });
    }
    setNewSkill("");
  };

  const removeSkill = (skillToRemove: string) => {
    if (!profile) return;
    
    setProfile({
      ...profile,
      skills: profile.skills.filter(s => s !== skillToRemove)
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="h-12 w-12 text-cyan-500 animate-pulse mx-auto mb-4" />
          <p className="text-zinc-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <p className="text-zinc-400">Profile not found</p>
      </div>
    );
  }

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
            <div>
              <h1 className="text-2xl font-bold text-white">Edit Profile</h1>
              <p className="text-sm text-zinc-400">Update your qualifications and preferences</p>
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

        <div className="space-y-6">
          {/* Basic Information */}
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Your professional identity</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm text-zinc-400 mb-2 block">Professional Title</label>
                <Input
                  type="text"
                  placeholder="e.g., Full Stack Developer, Data Scientist"
                  value={profile.title}
                  onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                  className="bg-zinc-800/50 border-zinc-700"
                />
              </div>

              <div>
                <label className="text-sm text-zinc-400 mb-2 block">Location</label>
                <Input
                  type="text"
                  placeholder="e.g., San Francisco, CA"
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  className="bg-zinc-800/50 border-zinc-700"
                />
              </div>

              <div>
                <label className="text-sm text-zinc-400 mb-2 block">Years of Experience</label>
                <Input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={profile.experience_years}
                  onChange={(e) => setProfile({ ...profile, experience_years: parseInt(e.target.value) || 0 })}
                  className="bg-zinc-800/50 border-zinc-700"
                />
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle>Skills</CardTitle>
              <CardDescription>Add your technical and professional skills</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Add a skill (e.g., Python, Leadership)"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    className="bg-zinc-800/50 border-zinc-700"
                  />
                  <Button onClick={addSkill} className="bg-cyan-500 hover:bg-cyan-600">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm"
                  >
                    {skill}
                    <button
                      onClick={() => removeSkill(skill)}
                      className="hover:text-cyan-300 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                {profile.skills.length === 0 && (
                  <p className="text-sm text-zinc-500">No skills added yet</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Education & Bio */}
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle>Education & Background</CardTitle>
              <CardDescription>Tell employers about your background</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm text-zinc-400 mb-2 block">Education</label>
                <Input
                  type="text"
                  placeholder="e.g., BS in Computer Science, Stanford University"
                  value={profile.education || ""}
                  onChange={(e) => setProfile({ ...profile, education: e.target.value })}
                  className="bg-zinc-800/50 border-zinc-700"
                />
              </div>

              <div>
                <label className="text-sm text-zinc-400 mb-2 block">Bio</label>
                <textarea
                  placeholder="Tell employers about yourself, your experience, and what you're looking for..."
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  className="w-full min-h-[120px] p-3 rounded-lg bg-zinc-800/50 border border-zinc-700 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex gap-3">
            <Link href="/dashboard/seeker" className="flex-1">
              <Button variant="outline" className="w-full border-zinc-700">
                Cancel
              </Button>
            </Link>
            <Button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 bg-cyan-500 hover:bg-cyan-600"
            >
              <Save className="h-4 w-4 mr-2" />
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
