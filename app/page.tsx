import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Users, Briefcase, Sparkles, UserCircle, Building2 } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-full">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            SmartHire
          </h1>
          <p className="text-2xl text-zinc-400">
            AI-Powered Talent Matching Platform
          </p>
          <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
            Match workers with perfect job opportunities using advanced AI algorithms.
            Analyze skill gaps, profile compatibility, and get intelligent recommendations.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-4 justify-center pt-4">
          <Link href="/signup">
            <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-6 text-lg rounded-xl">
              Get Started
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="px-8 py-6 text-lg rounded-xl border-zinc-700 hover:border-cyan-500/50">
              Log In
            </Button>
          </Link>
        </div>

        {/* User Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 max-w-3xl mx-auto">
          <div className="glass-card p-8 rounded-2xl hover:border-cyan-500/50 transition-all group">
            <UserCircle className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-semibold mb-2">For Job Seekers</h3>
            <p className="text-zinc-400 mb-4">Find your dream job with AI-powered matching</p>
            <ul className="text-sm text-zinc-500 space-y-2 text-left">
              <li>• Build your professional profile</li>
              <li>• Get personalized job recommendations</li>
              <li>• Track your applications</li>
            </ul>
          </div>

          <div className="glass-card p-8 rounded-2xl hover:border-blue-500/50 transition-all group">
            <Building2 className="w-12 h-12 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-semibold mb-2">For Recruiters</h3>
            <p className="text-zinc-400 mb-4">Find the perfect candidates for your company</p>
            <ul className="text-sm text-zinc-500 space-y-2 text-left">
              <li>• Post job openings</li>
              <li>• AI-powered candidate analysis</li>
              <li>• Manage your hiring pipeline</li>
            </ul>
          </div>
        </div>

        {/* Legacy Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-zinc-800">
          <Link href="/workers">
            <div className="glass-card p-6 rounded-xl hover:border-cyan-500/50 transition-all cursor-pointer group">
              <Users className="w-10 h-10 text-cyan-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold mb-1">Workers</h3>
              <p className="text-sm text-zinc-400">Browse worker profiles</p>
            </div>
          </Link>

          <Link href="/jobs">
            <div className="glass-card p-6 rounded-xl hover:border-cyan-500/50 transition-all cursor-pointer group">
              <Briefcase className="w-10 h-10 text-blue-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold mb-1">Jobs</h3>
              <p className="text-sm text-zinc-400">Explore job opportunities</p>
            </div>
          </Link>

          <Link href="/match">
            <div className="glass-card p-6 rounded-xl hover:border-cyan-500/50 transition-all cursor-pointer group">
              <Sparkles className="w-10 h-10 text-purple-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold mb-1">AI Matching</h3>
              <p className="text-sm text-zinc-400">Find perfect matches</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

