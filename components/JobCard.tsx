import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SkillBadge } from "@/components/SkillBadge";
import { Job } from "@/lib/api";
import { MapPin, Briefcase, DollarSign } from "lucide-react";

interface JobCardProps {
  job: Job;
  onClick?: () => void;
}

export function JobCard({ job, onClick }: JobCardProps) {
  return (
    <Card 
      className="hover:border-cyan-500/50 transition-all cursor-pointer group"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl group-hover:text-cyan-400 transition-colors">
              {job.title}
            </CardTitle>
            <p className="text-sm text-zinc-400 mt-1">{job.company}</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4 text-sm text-zinc-400">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            <span>{job.experience_required}+ years</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{job.location}</span>
          </div>
          {job.salary_range && (
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              <span>{job.salary_range}</span>
            </div>
          )}
        </div>

        <p className="text-sm text-zinc-500 line-clamp-2">
          {job.description}
        </p>

        <div>
          <p className="text-xs text-zinc-600 mb-2">Required Skills:</p>
          <div className="flex flex-wrap gap-2">
            {job.required_skills.slice(0, 5).map((skill, index) => (
              <SkillBadge key={index} skill={skill} variant="secondary" />
            ))}
            {job.required_skills.length > 5 && (
              <SkillBadge skill={`+${job.required_skills.length - 5} more`} variant="outline" />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
