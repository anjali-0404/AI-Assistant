import { useState } from "react";
import { type Rewrites } from "@shared/schema";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface RewriteDisplayProps {
  rewrites: Rewrites;
}

type Version = "neutral" | "inclusive" | "professional";

export default function RewriteDisplay({ rewrites }: RewriteDisplayProps) {
  const [activeTab, setActiveTab] = useState<Version>("inclusive");
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(rewrites[activeTab]);
    toast({ title: "Copied to clipboard", duration: 2000 });
  };

  const tabs: { id: Version; label: string; color: string }[] = [
    { id: "inclusive", label: "Inclusive", color: "bg-teal-500" },
    { id: "neutral", label: "Neutral", color: "bg-slate-500" },
    { id: "professional", label: "Professional", color: "bg-indigo-500" },
  ];

  return (
    <div className="bg-card rounded-2xl border border-border/50 shadow-sm overflow-hidden">
      <div className="border-b border-border/50 flex flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex-1 px-6 py-4 text-sm font-semibold transition-all duration-200 relative
              ${activeTab === tab.id ? "text-foreground bg-background" : "text-muted-foreground bg-muted/30 hover:bg-muted/50 hover:text-foreground"}
            `}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className={`absolute top-0 left-0 right-0 h-1 ${tab.color}`}
              />
            )}
            {tab.label} Version
          </button>
        ))}
      </div>

      <div className="p-6 md:p-8 min-h-[200px] relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="prose prose-slate max-w-none"
          >
            <p className="text-lg leading-relaxed text-foreground whitespace-pre-wrap">
              {rewrites[activeTab]}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="absolute top-4 right-4">
          <Button variant="ghost" size="sm" onClick={handleCopy} className="hover:bg-muted">
            <Copy className="w-4 h-4 mr-2" />
            Copy
          </Button>
        </div>
      </div>
    </div>
  );
}
