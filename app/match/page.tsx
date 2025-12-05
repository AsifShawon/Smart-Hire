"use client";

import { useEffect, useState } from "react";
import { MatchResultCard } from "@/components/MatchResultCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api, Worker, Job, MatchResult } from "@/lib/api";
import { Sparkles, AlertCircle } from "lucide-react";

export default function MatchPage() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedWorker, setSelectedWorker] = useState<string>("");
  const [selectedJob, setSelectedJob] = useState<string>("");
  const [matchMode, setMatchMode] = useState<"worker" | "job">("worker");
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setDataLoading(true);
      const [workersData, jobsData] = await Promise.all([
        api.getWorkers(),
        api.getJobs(),
      ]);
      setWorkers(workersData);
      setJobs(jobsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setDataLoading(false);
    }
  }

  async function findMatches() {
    if (matchMode === "worker" && !selectedWorker) {
      setError("Please select a worker");
      return;
    }
    if (matchMode === "job" && !selectedJob) {
      setError("Please select a job");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const results = matchMode === "worker"
        ? await api.findMatchesForWorker(selectedWorker)
        : await api.findMatchesForJob(selectedJob);
      setMatches(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to find matches");
    } finally {
      setLoading(false);
    }
  }

  if (dataLoading) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">AI Matching</h1>
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-cyan-400" />
          AI Matching
        </h1>
        <p className="text-zinc-400 mt-2">
          Find the best matches using advanced AI algorithms
        </p>
      </div>

      <div className="glass-card p-6 rounded-2xl mb-8">
        <div className="space-y-6">
          {/* Mode Selection */}
          <div className="flex gap-4">
            <Button
              variant={matchMode === "worker" ? "default" : "outline"}
              onClick={() => {
                setMatchMode("worker");
                setMatches([]);
              }}
              className="flex-1"
            >
              Find Jobs for Worker
            </Button>
            <Button
              variant={matchMode === "job" ? "default" : "outline"}
              onClick={() => {
                setMatchMode("job");
                setMatches([]);
              }}
              className="flex-1"
            >
              Find Workers for Job
            </Button>
          </div>

          {/* Selection */}
          <div className="space-y-4">
            {matchMode === "worker" ? (
              <div>
                <label className="text-sm text-zinc-400 mb-2 block">
                  Select Worker
                </label>
                <Select value={selectedWorker} onValueChange={setSelectedWorker}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a worker..." />
                  </SelectTrigger>
                  <SelectContent>
                    {workers.map((worker) => (
                      <SelectItem key={worker.id} value={worker.id}>
                        {worker.name} - {worker.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ) : (
              <div>
                <label className="text-sm text-zinc-400 mb-2 block">
                  Select Job
                </label>
                <Select value={selectedJob} onValueChange={setSelectedJob}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a job..." />
                  </SelectTrigger>
                  <SelectContent>
                    {jobs.map((job) => (
                      <SelectItem key={job.id} value={job.id}>
                        {job.title} at {job.company}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <Button
              onClick={findMatches}
              disabled={loading}
              className="w-full"
              size="lg"
            >
              {loading ? "Finding Matches..." : "Find Matches"}
            </Button>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="glass-card p-4 rounded-xl mb-8 border-red-500/20">
          <div className="flex items-center gap-3 text-red-400">
            <AlertCircle className="w-5 h-5" />
            <p>{error}</p>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
      )}

      {/* Results */}
      {!loading && matches.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Top {matches.length} Matches
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((match, index) => (
              <MatchResultCard key={index} match={match} />
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {!loading && matches.length === 0 && selectedWorker && (
        <div className="text-center py-12">
          <p className="text-zinc-500">
            Click "Find Matches" to see results
          </p>
        </div>
      )}
    </div>
  );
}
