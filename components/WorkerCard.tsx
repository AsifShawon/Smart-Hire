import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SkillBadge } from "@/components/SkillBadge";
import { Worker } from "@/lib/api";
import { MapPin, Briefcase } from "lucide-react";

interface WorkerCardProps {
  worker: Worker;
  onClick?: () => void;
}

export function WorkerCard({ worker, onClick }: WorkerCardProps) {
  return (
    <Card 
      className="hover:border-cyan-500/50 transition-all cursor-pointer group"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl group-hover:text-cyan-400 transition-colors">
              {worker.name}
            </CardTitle>
            <p className="text-sm text-zinc-400 mt-1">{worker.title}</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
            {worker.name.charAt(0)}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4 text-sm text-zinc-400">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            <span>{worker.experience_years} years exp</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{worker.location}</span>
          </div>
        </div>

        <p className="text-sm text-zinc-500 line-clamp-2">
          {worker.bio}
        </p>

        <div className="flex flex-wrap gap-2">
          {worker.skills.slice(0, 5).map((skill, index) => (
            <SkillBadge key={index} skill={skill} />
          ))}
          {worker.skills.length > 5 && (
            <Badge variant="secondary" className="text-xs">
              +{worker.skills.length - 5} more
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
