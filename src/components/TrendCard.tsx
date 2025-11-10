import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Heart, Eye } from "lucide-react";
import { worldCategories } from "@/data/worldCategories";

interface TrendCardProps {
  name: string;
  summary: string;
  viralityScore: number;
  world: string;
  categories: string[];
  sentiment: string;
  sources: string[];
  views?: string;
  engagement?: string;
  onClick?: () => void;
}

export const TrendCard = ({
  name,
  summary,
  viralityScore,
  world,
  categories,
  sentiment,
  sources,
  views,
  engagement,
  onClick,
}: TrendCardProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-accent";
    if (score >= 60) return "text-rose-gold";
    return "text-muted-foreground";
  };

  return (
    <Card
      className="group p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:bg-card-hover border-border"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{summary}</p>
        </div>
        <div className="flex flex-col items-end ml-4">
          <div className={`flex items-center gap-1 text-2xl font-bold ${getScoreColor(viralityScore)}`}>
            <TrendingUp className="w-5 h-5" />
            {viralityScore}
          </div>
          <span className="text-xs text-muted-foreground">Virality Score</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <Badge variant="secondary" className="text-xs">
          {world}
        </Badge>
        {(worldCategories[world] || []).slice(0, 4).map((category) => (
          <Badge key={category} variant="outline" className="text-xs">
            {category}
          </Badge>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex gap-4">
          {views && (
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {views}
            </div>
          )}
          {engagement && (
            <div className="flex items-center gap-1">
              <Heart className="w-3 h-3" />
              {engagement}
            </div>
          )}
        </div>
        <div className="flex gap-2">
          {sources.slice(0, 2).map((source) => (
            <span key={source} className="text-xs">
              {source}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
};
