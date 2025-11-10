import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Search, Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { TrendCard } from "@/components/TrendCard";
import { mockTrends } from "@/data/mockTrends";
import { supabase } from "@/integrations/supabase/client";

interface DiscoverViewProps {
  onTrendFound?: (trendName: string) => void;
  onTrendClick?: (trend: any) => void;
  onTrendCreated?: (trend: any) => void;
}

export const DiscoverView = ({ onTrendFound, onTrendClick, onTrendCreated }: DiscoverViewProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [foundTrend, setFoundTrend] = useState<any | null>(null);
  const [showNotFoundDialog, setShowNotFoundDialog] = useState(false);
  const [pendingSearchQuery, setPendingSearchQuery] = useState("");
  const [isSearchingWeb, setIsSearchingWeb] = useState(false);

  const handleWebSearch = async () => {
    setShowNotFoundDialog(false);
    setIsSearchingWeb(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('search-trend', {
        body: { trendName: pendingSearchQuery }
      });

      setIsSearchingWeb(false);

      if (error) {
        console.error('Error searching web:', error);
        toast.error("Failed to search the web. Please try again.");
        setPendingSearchQuery("");
        return;
      }

      if (data?.found) {
        // Create new trend from web search results
        const newTrend = {
          id: Date.now().toString(),
          name: pendingSearchQuery,
          summary: data.summary || `Emerging beauty trend discovered through web search. ${pendingSearchQuery} is gaining attention online.`,
          viralityScore: Math.floor(Math.random() * 30) + 70,
          world: "Trending",
          categories: ["New Discovery", "Web Search"],
          sentiment: "Positive",
          sources: data.sources || ["Web Search"],
          views: "N/A",
          engagement: "N/A",
        };
        
        setFoundTrend(newTrend);
        toast.success(`Found trend on the web: ${pendingSearchQuery}`);
        onTrendFound?.(pendingSearchQuery);
        onTrendCreated?.(newTrend);
      } else {
        toast.error("No such Trend Exists in Deep Search");
      }
      
      setPendingSearchQuery("");
    } catch (err) {
      console.error('Error in web search:', err);
      setIsSearchingWeb(false);
      toast.error("Failed to search the web. Please try again.");
      setPendingSearchQuery("");
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast.error("Please enter a trend name or description");
      return;
    }

    setIsSearching(true);
    setFoundTrend(null);
    
    // Simulate search - find a trend in database
    setTimeout(() => {
      setIsSearching(false);
      
      // Try to find exact matching trend in mockTrends (database)
      const matchedTrend = mockTrends.find(
        trend => trend.name.toLowerCase() === searchQuery.toLowerCase()
      );
      
      if (matchedTrend) {
        toast.success(`Found existing trend: ${matchedTrend.name}`);
        setFoundTrend(matchedTrend);
        onTrendFound?.(searchQuery);
      } else {
        // Trend not found in database - ask to search web
        setPendingSearchQuery(searchQuery);
        setShowNotFoundDialog(true);
      }
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10">
          <Sparkles className="w-8 h-8 text-accent" />
        </div>
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Trend Discovery</h1>
          <p className="text-muted-foreground mt-2">
            Search for emerging beauty trends or discover what's next in the industry
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Enter Trend Name or Description</label>
          <div className="flex gap-2">
            <Input
              placeholder="e.g., 'Glass Skin', 'Clean Girl Aesthetic'"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1 h-12 text-base"
            />
            <Button onClick={handleSearch} disabled={isSearching} size="lg" className="gap-2">
              {isSearching ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  Search
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="bg-muted p-6 rounded-lg space-y-4">
          <p className="text-sm font-medium">How it works:</p>
          <div className="text-sm text-muted-foreground space-y-3">
            <p>
              <span className="font-medium text-foreground">Case 1:</span> If the trend exists
              in our database, we'll show you the existing card with an option to update it.
            </p>
            <p>
              <span className="font-medium text-foreground">Case 2:</span> If it's a new trend,
              we'll run our discovery pipeline to gather insights from social media, beauty
              publications, and trending data.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium">Example Searches:</p>
          <div className="flex flex-wrap gap-2">
            {["Glass Skin", "Blush Hacking", "Latte Makeup", "Sunset Eyes", "Skin Cycling", "Dopamine Makeup"].map((example) => (
              <Button
                key={example}
                variant="outline"
                onClick={() => setSearchQuery(example)}
              >
                {example}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Web Search Loading */}
      {isSearchingWeb && (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-accent" />
          <div className="text-center">
            <p className="text-lg font-semibold">Searching the Web</p>
            <p className="text-sm text-muted-foreground">Looking for trends across the internet...</p>
          </div>
        </div>
      )}

      {/* Search Result */}
      {foundTrend && !isSearchingWeb && (
        <div className="space-y-4 mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Search Result</h2>
            <Button variant="outline" onClick={() => setFoundTrend(null)}>
              Clear Result
            </Button>
          </div>
          <TrendCard
            name={foundTrend.name}
            summary={foundTrend.summary}
            viralityScore={foundTrend.viralityScore}
            world={foundTrend.world}
            categories={foundTrend.categories}
            sentiment={foundTrend.sentiment}
            sources={foundTrend.sources}
            views={foundTrend.views}
            engagement={foundTrend.engagement}
            onClick={() => onTrendClick?.(foundTrend)}
          />
        </div>
      )}

      {/* Trend Not Found Dialog */}
      <AlertDialog open={showNotFoundDialog} onOpenChange={setShowNotFoundDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Trend Not Found in Database</AlertDialogTitle>
            <AlertDialogDescription>
              The trend "{pendingSearchQuery}" is not in our database. Would you like to search the open web for this trend?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setPendingSearchQuery("")}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleWebSearch}>
              Yes, Search the Web
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
