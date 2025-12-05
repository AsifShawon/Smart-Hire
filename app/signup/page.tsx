"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";
import { Sparkles, UserCircle, Building2 } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [userType, setUserType] = useState<'job_seeker' | 'recruiter' | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    company: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userType) {
      setError("Please select an account type");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const user = await api.signup({
        email: formData.email,
        password: formData.password,
        name: formData.name,
        user_type: userType,
        company: userType === 'recruiter' ? formData.company : undefined
      });

      // Store user info in localStorage (dummy auth)
      localStorage.setItem('user', JSON.stringify(user));

      // Redirect to appropriate dashboard
      if (user.user_type === 'job_seeker') {
        router.push('/dashboard/seeker');
      } else {
        router.push('/dashboard/recruiter');
      }
    } catch (err: any) {
      setError(err.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="h-8 w-8 text-cyan-500" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              SmartHire
            </h1>
          </div>
          <p className="text-zinc-400 text-lg">
            Join SmartHire - AI-powered talent matching
          </p>
        </div>

        {/* Account Type Selection */}
        {!userType && (
          <div className="grid md:grid-cols-2 gap-6">
            <Card 
              className="bg-zinc-900/50 border-zinc-800 hover:border-cyan-500/50 transition-all cursor-pointer group"
              onClick={() => setUserType('job_seeker')}
            >
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                  <UserCircle className="h-8 w-8 text-cyan-500" />
                </div>
                <CardTitle className="text-2xl">Job Seeker</CardTitle>
                <CardDescription className="text-zinc-400">
                  Find your dream job with AI-powered matching
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-zinc-400">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    Build your professional profile
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    Get AI-powered job recommendations
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    Apply to jobs with one click
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    Track your applications
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card 
              className="bg-zinc-900/50 border-zinc-800 hover:border-blue-500/50 transition-all cursor-pointer group"
              onClick={() => setUserType('recruiter')}
            >
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                  <Building2 className="h-8 w-8 text-blue-500" />
                </div>
                <CardTitle className="text-2xl">Recruiter</CardTitle>
                <CardDescription className="text-zinc-400">
                  Find the perfect candidates for your company
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-zinc-400">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    Post job openings
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    Receive qualified applications
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    AI-powered candidate analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    Manage your hiring pipeline
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Signup Form */}
        {userType && (
          <Card className="bg-zinc-900/50 border-zinc-800 max-w-md mx-auto">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                {userType === 'job_seeker' ? (
                  <UserCircle className="h-6 w-6 text-cyan-500" />
                ) : (
                  <Building2 className="h-6 w-6 text-blue-500" />
                )}
                <CardTitle>
                  {userType === 'job_seeker' ? 'Job Seeker' : 'Recruiter'} Sign Up
                </CardTitle>
              </div>
              <CardDescription>
                Create your account to get started
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <label className="text-sm text-zinc-400 mb-2 block">
                    {userType === 'job_seeker' ? 'Full Name' : 'Company Name'}
                  </label>
                  <Input
                    type="text"
                    placeholder={userType === 'job_seeker' ? 'John Doe' : 'Acme Inc.'}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-zinc-800/50 border-zinc-700"
                  />
                </div>

                <div>
                  <label className="text-sm text-zinc-400 mb-2 block">Email</label>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-zinc-800/50 border-zinc-700"
                  />
                </div>

                <div>
                  <label className="text-sm text-zinc-400 mb-2 block">Password</label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    className="bg-zinc-800/50 border-zinc-700"
                  />
                </div>

                {error && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {error}
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setUserType(null)}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading}
                    className={`flex-1 ${
                      userType === 'job_seeker' 
                        ? 'bg-cyan-500 hover:bg-cyan-600' 
                        : 'bg-blue-500 hover:bg-blue-600'
                    }`}
                  >
                    {loading ? "Creating account..." : "Sign Up"}
                  </Button>
                </div>

                <p className="text-sm text-center text-zinc-400">
                  Already have an account?{" "}
                  <Link href="/login" className="text-cyan-500 hover:underline">
                    Log in
                  </Link>
                </p>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
