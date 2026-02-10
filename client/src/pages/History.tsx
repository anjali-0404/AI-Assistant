import { useAnalyses } from "@/hooks/use-analyses";
import { format } from "date-fns";
import { Link } from "wouter";
import { ArrowRight, Calendar, Search } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function History() {
  const { data: analyses, isLoading } = useAnalyses();
  const [search, setSearch] = useState("");

  const filteredAnalyses = analyses?.filter(a => 
    a.originalText.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold font-serif text-foreground">
            History
          </h1>
          <p className="text-muted-foreground text-lg">
            Review your past analyses and improvements.
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search history..." 
            className="pl-9 rounded-xl bg-card"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32 w-full rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredAnalyses?.map((analysis) => (
            <Link key={analysis.id} href={`/analysis/${analysis.id}`}>
              <div className="group bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-pointer">
                <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
                   <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {analysis.createdAt && format(new Date(analysis.createdAt), "MMMM d, yyyy • h:mm a")}
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          analysis.biasScore < 20 ? "bg-green-100 text-green-700" :
                          analysis.biasScore < 50 ? "bg-yellow-100 text-yellow-700" :
                          "bg-red-100 text-red-700"
                        }`}>
                          Score: {analysis.biasScore}
                        </span>
                      </div>
                      <p className="text-foreground font-medium line-clamp-2 leading-relaxed">
                        "{analysis.originalText}"
                      </p>
                   </div>
                   <div className="flex items-center text-primary font-semibold group-hover:translate-x-1 transition-transform">
                      View Details <ArrowRight className="w-4 h-4 ml-2" />
                   </div>
                </div>
              </div>
            </Link>
          ))}
          {filteredAnalyses?.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              No analyses found matching your search.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
