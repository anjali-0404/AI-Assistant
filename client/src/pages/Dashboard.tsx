import { useState } from "react";
import { useAnalyze } from "@/hooks/use-analyses";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, ArrowRight } from "lucide-react";
import BiasScore from "@/components/BiasScore";
import BiasCard from "@/components/BiasCard";
import RewriteDisplay from "@/components/RewriteDisplay";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [text, setText] = useState("");
  const { mutate: analyze, data: result, isPending } = useAnalyze();

  const handleSubmit = () => {
    if (!text.trim()) return;
    analyze({ text });
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-foreground">
          Dashboard
        </h1>
        <p className="text-muted-foreground text-lg">
          Detect bias and improve inclusivity in your writing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-card rounded-2xl border border-border/50 shadow-sm p-1">
            <Textarea
              placeholder="Paste your text here to analyze for bias..."
              className="min-h-[200px] border-0 focus-visible:ring-0 resize-y rounded-xl text-lg p-6 bg-transparent"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="border-t border-border/50 p-4 flex justify-between items-center bg-muted/20 rounded-b-xl">
              <span className="text-xs text-muted-foreground">
                {text.length} characters
              </span>
              <Button 
                onClick={handleSubmit} 
                disabled={isPending || text.length < 10}
                className="rounded-xl px-6 font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Analyze Text
                  </>
                )}
              </Button>
            </div>
          </div>
          
          {/* Results Section */}
          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8 mt-12"
            >
              <div className="space-y-4">
                <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
                  <span className="w-8 h-1 bg-primary rounded-full inline-block"></span>
                  Rewritten Versions
                </h2>
                <RewriteDisplay rewrites={result.rewrittenVersions} />
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
                  <span className="w-8 h-1 bg-orange-500 rounded-full inline-block"></span>
                  Detected Biases ({result.detectedBiases.length})
                </h2>
                {result.detectedBiases.length === 0 ? (
                  <div className="p-8 text-center bg-green-50/50 border border-green-100 rounded-xl text-green-700">
                    <p className="font-medium">No significant biases detected. Great job!</p>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {result.detectedBiases.map((bias, idx) => (
                      <BiasCard key={idx} bias={bias} />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>

        {/* Sidebar / Score Section */}
        <div className="space-y-6">
          <div className="bg-card rounded-2xl border border-border/50 shadow-sm p-6 sticky top-24">
             <h3 className="font-semibold text-lg mb-6 text-center">Analysis Score</h3>
             {result ? (
               <div className="space-y-6">
                 <BiasScore score={result.biasScore} />
                 <div className="text-center space-y-2">
                    <p className="text-sm text-muted-foreground">
                      {result.biasScore < 20 ? "Your text is very inclusive." : 
                       result.biasScore < 50 ? "Some biased language detected." : 
                       "Significant bias detected."}
                    </p>
                    <div className="flex justify-center gap-2 text-xs font-medium">
                       <span className="px-2 py-1 rounded-full bg-green-100 text-green-700">0-20 Good</span>
                       <span className="px-2 py-1 rounded-full bg-yellow-100 text-yellow-700">21-50 Fair</span>
                       <span className="px-2 py-1 rounded-full bg-red-100 text-red-700">51+ High</span>
                    </div>
                 </div>
               </div>
             ) : (
               <div className="h-64 flex flex-col items-center justify-center text-muted-foreground/50 border-2 border-dashed border-border rounded-xl">
                 <Sparkles className="w-12 h-12 mb-2" />
                 <p className="text-sm">Run analysis to see score</p>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
