import { Badge } from "@/components/ui/badge";

interface SkillBadgeProps {
  skill: string;
  variant?: "default" | "secondary" | "outline";
}

export function SkillBadge({ skill, variant = "default" }: SkillBadgeProps) {
  return (
    <Badge variant={variant} className="text-xs">
      {skill}
    </Badge>
  );
}
