import { useRoute } from "wouter";
import { useAnalysis } from "@/hooks/use-analyses";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Link } from "wouter";
import BiasScore from "@/components/BiasScore";
import BiasCard from "@/components/BiasCard";
import RewriteDisplay from "@/components/RewriteDisplay";
import { type DetectedBias, type Rewrites } from "@shared/schema";

export default function AnalysisDetail() {
  const [, params] = useRoute("/analysis/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: analysis, isLoading, error } = useAnalysis(id);

  if (isLoading) {
    return (
      <div className="h-[50vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Analysis Not Found</h2>
        <Link href="/history">
          <Button>Return to History</Button>
        </Link>
      </div>
    );
  }

  // Type assertions for JSON fields (since they come from DB as generic types)
  const detectedBiases = analysis.detectedBiases as unknown as DetectedBias[];
  const rewrittenVersions = analysis.rewrittenVersions as unknown as Rewrites;

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Link href="/history">
        <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-primary mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to History
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-card rounded-2xl border border-border/50 p-6 md:p-8">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Original Text
            </h3>
            <p className="text-lg leading-relaxed text-foreground whitespace-pre-wrap">
              {analysis.originalText}
            </p>
          </div>

          <div className="space-y-4">
             <h2 className="text-2xl font-serif font-bold">Suggestions</h2>
             <RewriteDisplay rewrites={rewrittenVersions} />
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif font-bold">Detected Biases</h2>
            <div className="grid gap-4">
               {detectedBiases.map((bias, idx) => (
                 <BiasCard key={idx} bias={bias} />
               ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card rounded-2xl border border-border/50 shadow-sm p-6 sticky top-24">
             <h3 className="font-semibold text-lg mb-6 text-center">Analysis Score</h3>
             <BiasScore score={analysis.biasScore} />
          </div>
        </div>
      </div>
    </div>
  );
}
