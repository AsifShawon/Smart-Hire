import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SkillBadge } from "@/components/SkillBadge";
import { MatchResult } from "@/lib/api";
import { TrendingUp, AlertCircle } from "lucide-react";

interface MatchResultCardProps {
  match: MatchResult;
  onClick?: () => void;
}

export function MatchResultCard({ match, onClick }: MatchResultCardProps) {
  const item = match.item;
  const scorePercentage = Math.round(match.score * 100);
  const isGoodMatch = scorePercentage >= 70;
  const isWorker = 'experience_years' in item;

  return (
    <Card 
      className="hover:border-cyan-500/50 transition-all cursor-pointer group"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg group-hover:text-cyan-400 transition-colors">
              {isWorker ? item.name : item.title}
            </CardTitle>
            <p className="text-sm text-zinc-400 mt-1">
              {isWorker ? item.title : item.company}
            </p>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${
            isGoodMatch 
              ? 'bg-green-500/10 text-green-400' 
              : 'bg-yellow-500/10 text-yellow-400'
          }`}>
            <TrendingUp className="w-4 h-4" />
            <span className="font-bold">{scorePercentage}%</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Match Score Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-zinc-500">
            <span>Match Score</span>
            <span>{scorePercentage}%</span>
          </div>
          <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all ${
                isGoodMatch 
                  ? 'bg-gradient-to-r from-green-500 to-cyan-500' 
                  : 'bg-gradient-to-r from-yellow-500 to-orange-500'
              }`}
              style={{ width: `${scorePercentage}%` }}
            />
          </div>
        </div>

        {/* Missing Skills */}
        {match.missing_skills && match.missing_skills.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <AlertCircle className="w-4 h-4" />
              <span>Missing Skills</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {match.missing_skills.map((skill, index) => (
                <SkillBadge key={index} skill={skill} variant="outline" />
              ))}
            </div>
          </div>
        )}

        {/* AI Explanation */}
        {match.explanation && (
          <div className="text-xs text-zinc-400 italic border-l-2 border-cyan-500/30 pl-3">
            {match.explanation}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
