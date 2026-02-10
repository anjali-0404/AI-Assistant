import { type DetectedBias } from "@shared/schema";
import { AlertTriangle, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";

interface BiasCardProps {
  bias: DetectedBias;
}

export default function BiasCard({ bias }: BiasCardProps) {
  return (
    <div className="group bg-card rounded-xl p-5 border border-border/50 hover:border-border hover:shadow-lg transition-all duration-300">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-orange-50 text-orange-600">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-foreground">{bias.type} Bias</h4>
            {bias.affectedGroup && (
              <p className="text-xs text-muted-foreground">Affects: {bias.affectedGroup}</p>
            )}
          </div>
        </div>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <Info className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              <p>{bias.explanation}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      
      {bias.highlight && (
        <div className="mt-4 p-3 bg-muted/50 rounded-lg border border-border/50 group-hover:bg-muted transition-colors">
          <p className="text-sm text-muted-foreground mb-1 font-medium">Flagged Text:</p>
          <p className="text-sm font-medium text-destructive">"{bias.highlight}"</p>
        </div>
      )}
      
      <div className="mt-4 pt-4 border-t border-border/50">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {bias.explanation}
        </p>
      </div>
    </div>
  );
}
