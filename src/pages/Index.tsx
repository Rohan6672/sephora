import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Sparkles, Calendar } from "lucide-react";
import { toast } from "sonner";
import { TrendCard } from "@/components/TrendCard";
import { DiscoverView } from "@/components/DiscoverView";
import { TrendDetailDialog } from "@/components/TrendDetailDialog";
import { mockTrends, worlds, Trend } from "@/data/mockTrends";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import sephoraLogo from "@/assets/sephora-logo.png";

const Index = () => {
  const [activeView, setActiveView] = useState<"trends" | "discover">("trends");
  const [selectedTrend, setSelectedTrend] = useState<Trend | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedWorld, setSelectedWorld] = useState("All");
  const [allTrends, setAllTrends] = useState<Trend[]>(mockTrends);

  const filteredTrends =
    selectedWorld === "All"
      ? allTrends
      : allTrends.filter((trend) => trend.world === selectedWorld);

  const sortedTrends = [...filteredTrends].sort((a, b) => b.viralityScore - a.viralityScore);

  const handleTrendClick = (trend: Trend) => {
    setSelectedTrend(trend);
    setDetailOpen(true);
  };

  const handleAddNewTrend = (trend: Trend) => {
    setAllTrends(prev => [trend, ...prev]);
  };

  const lastUpdated = new Date().toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZoneName: "short",
  });

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar activeView={activeView} onViewChange={setActiveView} />
        
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="border-b border-border bg-card sticky top-0 z-10">
            {/* Sephora signature stripes */}
            <div className="flex h-1.5">
              <div className="flex-1 bg-foreground"></div>
              <div className="flex-1 bg-background"></div>
              <div className="flex-1 bg-foreground"></div>
              <div className="flex-1 bg-background"></div>
              <div className="flex-1 bg-foreground"></div>
              <div className="flex-1 bg-background"></div>
              <div className="flex-1 bg-foreground"></div>
              <div className="flex-1 bg-background"></div>
              <div className="flex-1 bg-foreground"></div>
              <div className="flex-1 bg-background"></div>
            </div>
            <div className="container mx-auto px-6 py-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <SidebarTrigger />
                  <img src={sephoraLogo} alt="Sephora" className="h-10 w-auto" />
                  <div className="border-l border-border pl-6 h-12 flex flex-col justify-center">
                    <h1 className="text-2xl font-bold tracking-tight">
                      {activeView === "trends" ? "Sephora Trends Dashboard" : "Trend Discovery"}
                    </h1>
                    {activeView === "trends" && (
                      <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        Last updated: {lastUpdated}
                      </p>
                    )}
                  </div>
                </div>
                {activeView === "trends" && (
                  <Button onClick={() => setActiveView("discover")} size="lg" className="gap-2">
                    <Sparkles className="w-4 h-4" />
                    Discover Trend
                  </Button>
                )}
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="container mx-auto px-6 py-8">{activeView === "trends" ? (
        <Tabs value={selectedWorld} onValueChange={setSelectedWorld} className="space-y-6">
          <TabsList className="w-full justify-start overflow-x-auto flex-nowrap h-auto gap-2 bg-muted/50 p-2">
            {worlds.map((world) => (
              <TabsTrigger
                key={world}
                value={world}
                className="whitespace-nowrap data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
              >
                {world}
              </TabsTrigger>
            ))}
          </TabsList>

          {worlds.map((world) => (
            <TabsContent key={world} value={world} className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">
                  {world === "All" ? "All Trends" : `${world} Trends`}
                </h2>
                <span className="text-sm text-muted-foreground">
                  {sortedTrends.length} trend{sortedTrends.length !== 1 ? "s" : ""} found
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedTrends.map((trend) => (
                  <TrendCard
                    key={trend.id}
                    name={trend.name}
                    summary={trend.summary}
                    viralityScore={trend.viralityScore}
                    world={trend.world}
                    categories={trend.categories}
                    sentiment={trend.sentiment}
                    sources={trend.sources}
                    views={trend.views}
                    engagement={trend.engagement}
                    onClick={() => handleTrendClick(trend)}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
            </Tabs>
            ) : (
              <DiscoverView onTrendClick={handleTrendClick} onTrendCreated={handleAddNewTrend} />
            )}
          </main>
        </div>
      </div>

      {/* Trend Detail Dialog */}
      <TrendDetailDialog
        open={detailOpen}
        onOpenChange={setDetailOpen}
        trend={selectedTrend}
      />
    </SidebarProvider>
  );
};

export default Index;
