import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrendingUp, Heart, Eye, Calendar, Globe, ThumbsUp, ThumbsDown, Settings } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { worldCategories } from "@/data/worldCategories";
import { worldSubcategories } from "@/data/worldSubcategories";
import { getProductsByWorld } from "@/data/sephoraProducts";
import { getTaxonomyFeatures } from "@/data/productTaxonomy";

interface TrendDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trend: {
    name: string;
    summary: string;
    viralityScore: number;
    world: string;
    categories: string[];
    sentiment: string;
    sources: string[];
    views?: string;
    engagement?: string;
    shares?: string;
    expertComments?: string;
  } | null;
}

export const TrendDetailDialog = ({ open, onOpenChange, trend }: TrendDetailDialogProps) => {
  const [expertNote, setExpertNote] = useState("");
  const [expertName, setExpertName] = useState("");
  const [proportionDialogOpen, setProportionDialogOpen] = useState(false);
  const [proportions, setProportions] = useState({
    titles: 45,
    views: 25,
    shares: 8
  });
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>("");

  if (!trend) return null;

  // Determine sentiment type and color
  const getSentimentConfig = () => {
    const sentiment = trend.sentiment.toLowerCase();
    if (sentiment.includes('positive')) {
      return { icon: ThumbsUp, color: 'text-green-500', bgColor: 'bg-green-500/10', label: 'Positive' };
    } else if (sentiment.includes('negative')) {
      return { icon: ThumbsDown, color: 'text-red-500', bgColor: 'bg-red-500/10', label: 'Negative' };
    } else {
      return { icon: ThumbsUp, color: 'text-yellow-500', bgColor: 'bg-yellow-500/10', label: 'Neutral' };
    }
  };

  const sentimentConfig = getSentimentConfig();
  const SentimentIcon = sentimentConfig.icon;

  // Get top 4 subcategories for this trend's world and categories
  const getTopSubcategories = () => {
    const subcats: string[] = [];
    const categories = worldCategories[trend.world] || [];
    
    categories.forEach((category) => {
      const worldSubcats = worldSubcategories[trend.world];
      if (worldSubcats && worldSubcats[category]) {
        subcats.push(...worldSubcats[category].filter(sub => sub)); // Filter out null/empty
      }
    });
    
    // Return unique subcategories, limited to 4
    return [...new Set(subcats)].slice(0, 4);
  };

  const handleSaveNote = () => {
    if (!expertName.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!expertNote.trim()) {
      toast.error("Please enter a note");
      return;
    }
    toast.success("Expert note saved successfully");
    setExpertNote("");
    setExpertName("");
  };

  const handleSaveProportions = () => {
    const total = proportions.titles + proportions.views + proportions.shares;
    if (total > 100) {
      toast.error("Total percentage cannot exceed 100%");
      return;
    }
    toast.success("Score proportions updated successfully");
    setProportionDialogOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-2xl">{trend.name}</DialogTitle>
        </DialogHeader>

        {/* Overview - Always Visible */}
        <div className="space-y-2 pb-3 border-b">
          <div>
            <h3 className="font-semibold mb-1 text-xs text-muted-foreground">TREND SUMMARY</h3>
            <p className="text-xs leading-relaxed line-clamp-2">{trend.summary}</p>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <div className="bg-muted p-2 rounded-lg">
              <div className="flex items-center gap-1 mb-1">
                <TrendingUp className="w-3 h-3 text-accent" />
                <span className="text-xs text-muted-foreground">Virality</span>
              </div>
              <div className="text-xl font-bold text-accent">{trend.viralityScore}</div>
              <button
                onClick={() => setProportionDialogOpen(true)}
                className="flex items-center gap-1 text-[10px] text-foreground hover:text-accent transition-colors underline"
              >
                Update
                <Settings className="w-2 h-2" />
              </button>
            </div>
            <div className="bg-muted p-2 rounded-lg">
              <div className="flex items-center gap-1 mb-1">
                <Eye className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Views</span>
              </div>
              <div className="text-sm font-semibold">{trend.views || "57M"}</div>
            </div>
            <div className="bg-muted p-2 rounded-lg">
              <div className="flex items-center gap-1 mb-1">
                <Heart className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Shares</span>
              </div>
              <div className="text-sm font-semibold">{trend.shares || "2.1M"}</div>
            </div>
            <div className="bg-muted p-2 rounded-lg">
              <div className="flex items-center gap-1 mb-1">
                <Globe className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">World</span>
              </div>
              <div className="text-sm font-semibold">{trend.world}</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <h3 className="font-semibold mb-1 text-xs text-muted-foreground">SOURCES</h3>
              <div className="flex items-center gap-1 flex-wrap">
                {trend.sources.map((source) => (
                  <Badge key={source} variant="outline" className="text-[10px] py-0 px-1.5">
                    {source}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-1 text-xs text-muted-foreground">KEYWORDS</h3>
              <div className="flex items-center gap-1 flex-wrap">
                <Badge variant="secondary" className="text-[10px] py-0 px-1.5">glowing skin</Badge>
                <Badge variant="secondary" className="text-[10px] py-0 px-1.5">dewy makeup</Badge>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-1 text-xs text-muted-foreground">HASHTAGS</h3>
              <div className="flex items-center gap-1 flex-wrap">
                <Badge variant="outline" className="text-[10px] py-0 px-1.5">#glowingskin</Badge>
                <Badge variant="outline" className="text-[10px] py-0 px-1.5">#dewymakeup</Badge>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-1 text-xs text-muted-foreground">SENTIMENT</h3>
            <div className={`flex items-center gap-2 p-2 rounded-lg ${sentimentConfig.bgColor}`}>
              <div className={`p-1 rounded-full ${sentimentConfig.bgColor}`}>
                <SentimentIcon className={`w-4 h-4 ${sentimentConfig.color}`} />
              </div>
              <div>
                <div className="font-semibold text-xs">{sentimentConfig.label}</div>
                <div className="text-[10px] text-muted-foreground">
                  Based on social media analysis
                </div>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="insights" className="flex-1 overflow-hidden flex flex-col mt-2">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="insights" className="text-xs">Insights</TabsTrigger>
            <TabsTrigger value="social" className="text-xs">Social Media</TabsTrigger>
            <TabsTrigger value="images" className="text-xs">Image Bank</TabsTrigger>
            <TabsTrigger value="notes" className="text-xs">Expert Notes</TabsTrigger>
            <TabsTrigger value="performance" className="text-xs">Performance</TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-y-auto mt-2">

            <TabsContent value="insights" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted p-6 rounded-lg">
                  <h3 className="font-semibold mb-3">Top Categories</h3>
                  <div className="flex flex-wrap gap-2">
                    {(worldCategories[trend.world] || []).slice(0, 4).map((category) => (
                      <Badge key={category} variant="secondary">
                        {category}
                      </Badge>
                    ))}
                    {(!worldCategories[trend.world] || worldCategories[trend.world].length === 0) && (
                      <span className="text-sm text-muted-foreground">No categories available</span>
                    )}
                  </div>
                </div>
                <div className="bg-muted p-6 rounded-lg">
                  <h3 className="font-semibold mb-3">Top Sub-Categories</h3>
                  <div className="flex flex-wrap gap-2">
                    {getTopSubcategories().map((subcategory) => (
                      <Badge key={subcategory} variant="outline">
                        {subcategory}
                      </Badge>
                    ))}
                    {getTopSubcategories().length === 0 && (
                      <span className="text-sm text-muted-foreground">No sub-categories available</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-3">Associated Sephora Products</h3>
                <div className="grid grid-cols-2 gap-3">
                  {getProductsByWorld(trend.world, 4).map((product, index) => (
                    <div key={index} className="border rounded-lg p-3">
                      <div className="font-medium text-sm mb-1">{product.brandName}</div>
                      <div className="text-xs text-muted-foreground line-clamp-2">{product.productName}</div>
                    </div>
                  ))}
                  {getProductsByWorld(trend.world, 4).length === 0 && (
                    <span className="text-sm text-muted-foreground col-span-2">No associated products available</span>
                  )}
                </div>
              </div>
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-3">Product Features (Taxonomy)</h3>
                <div className="space-y-4">
                  {getTaxonomyFeatures(trend.world, worldCategories[trend.world] || [], 4).map((feature, index) => (
                    <div key={index}>
                      <div className="text-sm font-medium mb-2">{feature.type}</div>
                      <div className="flex flex-wrap gap-2">
                        {feature.values.map((value) => (
                          <Badge key={value} variant="secondary" className="text-xs">
                            {value}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                  {getTaxonomyFeatures(trend.world, worldCategories[trend.world] || [], 4).length === 0 && (
                    <span className="text-sm text-muted-foreground">No taxonomy features available</span>
                  )}
                </div>
              </div>
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-3">Key Insights</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Trending upward across Gen Z demographics (18-24)</li>
                  <li>• Peak engagement during evening hours (7-10 PM EST)</li>
                  <li>• Strong correlation with Korean beauty content</li>
                  <li>• Associated with sustainable and clean beauty movements</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="social" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="border rounded-lg p-4">
                  <div className="font-semibold mb-3">TikTok</div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <div className="text-xl font-bold text-accent mb-1">57M</div>
                      <div className="text-xs text-muted-foreground">Views</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-accent mb-1">4.2M</div>
                      <div className="text-xs text-muted-foreground">Likes</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-accent mb-1">892K</div>
                      <div className="text-xs text-muted-foreground">Shares</div>
                    </div>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="font-semibold mb-3">Instagram</div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <div className="text-xl font-bold text-accent mb-1">23M</div>
                      <div className="text-xs text-muted-foreground">Views</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-accent mb-1">3.1M</div>
                      <div className="text-xs text-muted-foreground">Likes</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-accent mb-1">654K</div>
                      <div className="text-xs text-muted-foreground">Shares</div>
                    </div>
                  </div>
                </div>
                <div className="border rounded-lg p-4 col-span-2">
                  <div className="font-semibold mb-3">YouTube</div>
                  <div className="grid grid-cols-3 gap-3 max-w-md">
                    <div>
                      <div className="text-xl font-bold text-accent mb-1">8.4M</div>
                      <div className="text-xs text-muted-foreground">Views</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-accent mb-1">1.2M</div>
                      <div className="text-xs text-muted-foreground">Likes</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-accent mb-1">287K</div>
                      <div className="text-xs text-muted-foreground">Shares</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-4">Relevant Influencers</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="border rounded-lg p-3">
                    <div className="font-medium text-sm mb-1">@hyramyarbro</div>
                    <div className="text-xs text-muted-foreground mb-2">TikTok • 15.2M followers</div>
                    <div className="text-xs text-muted-foreground">
                      Posted about #{trend.name.toLowerCase().replace(/\s+/g, '')} with skincare routine tips
                    </div>
                  </div>
                  <div className="border rounded-lg p-3">
                    <div className="font-medium text-sm mb-1">@jamescharles</div>
                    <div className="text-xs text-muted-foreground mb-2">YouTube • 23.8M subscribers</div>
                    <div className="text-xs text-muted-foreground">
                      Created tutorial featuring {trend.name} in recent makeup video
                    </div>
                  </div>
                  <div className="border rounded-lg p-3">
                    <div className="font-medium text-sm mb-1">@mikayla</div>
                    <div className="text-xs text-muted-foreground mb-2">TikTok • 14.5M followers</div>
                    <div className="text-xs text-muted-foreground">
                      Shared first impressions and comparison with #{trend.name.toLowerCase().replace(/\s+/g, '')}
                    </div>
                  </div>
                  <div className="border rounded-lg p-3">
                    <div className="font-medium text-sm mb-1">@hudabeauty</div>
                    <div className="text-xs text-muted-foreground mb-2">Instagram • 52.1M followers</div>
                    <div className="text-xs text-muted-foreground">
                      Featured {trend.name} in beauty trends roundup and product recommendations
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="images">
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                    <span className="text-muted-foreground">Image {i}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="notes" className="space-y-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="expert-name" className="text-sm font-medium mb-2 block">
                    Name *
                  </Label>
                  <Input
                    id="expert-name"
                    placeholder="Enter your name..."
                    value={expertName}
                    onChange={(e) => setExpertName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="expert-note" className="text-sm font-medium mb-2 block">
                    Add Expert Note *
                  </Label>
                  <Textarea
                    id="expert-note"
                    placeholder="Share your insights about this trend..."
                    value={expertNote}
                    onChange={(e) => setExpertNote(e.target.value)}
                    className="min-h-[120px]"
                    required
                  />
                </div>
                <Button onClick={handleSaveNote}>
                  Save Note
                </Button>
              </div>
              <div className="space-y-3">
                <div className="border-l-2 border-accent pl-4 py-2">
                  <div className="text-sm text-muted-foreground mb-1">2 days ago</div>
                  <p className="text-sm">
                    Emerging strongly in Gen Z skinfluencer spaces. Consider featuring in Q1
                    campaign. - Expert
                  </p>
                </div>
                <div className="border-l-2 border-muted pl-4 py-2">
                  <div className="text-sm text-muted-foreground mb-1">1 week ago</div>
                  <p className="text-sm">
                    Seeing increased demand for dewy primers and highlighters in US stores. - Category Lead
                  </p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Select Category</Label>
                  <Select value={selectedCategory} onValueChange={(value) => {
                    setSelectedCategory(value);
                    setSelectedSubCategory(""); // Reset sub-category when category changes
                  }}>
                    <SelectTrigger className="w-full bg-background">
                      <SelectValue placeholder="Choose a category" />
                    </SelectTrigger>
                    <SelectContent className="bg-background z-50">
                      {(worldCategories[trend.world] || []).map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-sm font-medium mb-2 block">Select Sub-Category</Label>
                  <Select 
                    value={selectedSubCategory} 
                    onValueChange={setSelectedSubCategory}
                    disabled={!selectedCategory}
                  >
                    <SelectTrigger className="w-full bg-background">
                      <SelectValue placeholder={selectedCategory ? "Choose a sub-category" : "Select category first"} />
                    </SelectTrigger>
                    <SelectContent className="bg-background z-50">
                      {selectedCategory && worldSubcategories[trend.world]?.[selectedCategory]?.map((subCategory) => (
                        <SelectItem key={subCategory} value={subCategory}>
                          {subCategory}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-4">Category Performance</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Sales Volume YTD</div>
                    <div className="text-3xl font-bold text-accent">1.2M</div>
                    <div className="text-xs text-muted-foreground">Units sold year-to-date</div>
                    <div className="flex items-center gap-1 mt-2">
                      <TrendingUp className="w-3 h-3 text-green-500" />
                      <span className="text-xs text-green-500">+18.5% vs last year</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Sales (Dollars) YTD</div>
                    <div className="text-3xl font-bold text-accent">$24.8M</div>
                    <div className="text-xs text-muted-foreground">Revenue year-to-date</div>
                    <div className="flex items-center gap-1 mt-2">
                      <TrendingUp className="w-3 h-3 text-green-500" />
                      <span className="text-xs text-green-500">+22.3% vs last year</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>

      {/* Proportion Configuration Dialog */}
      <Dialog open={proportionDialogOpen} onOpenChange={setProportionDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Update Score Proportions</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="titles" className="text-sm font-medium mb-2 block">
                Titles (%)
              </Label>
              <Input
                id="titles"
                type="number"
                min="0"
                max="100"
                value={proportions.titles}
                onChange={(e) => setProportions({ ...proportions, titles: Number(e.target.value) })}
              />
              <p className="text-xs text-muted-foreground mt-1">Reference: Allure, Byrdie</p>
            </div>
            <div>
              <Label htmlFor="views" className="text-sm font-medium mb-2 block">
                #Views (%)
              </Label>
              <Input
                id="views"
                type="number"
                min="0"
                max="100"
                value={proportions.views}
                onChange={(e) => setProportions({ ...proportions, views: Number(e.target.value) })}
              />
              <p className="text-xs text-muted-foreground mt-1">Reference: YouTube, TikTok</p>
            </div>
            <div>
              <Label htmlFor="shares" className="text-sm font-medium mb-2 block">
                #Shares (%)
              </Label>
              <Input
                id="shares"
                type="number"
                min="0"
                max="100"
                value={proportions.shares}
                onChange={(e) => setProportions({ ...proportions, shares: Number(e.target.value) })}
              />
              <p className="text-xs text-muted-foreground mt-1">Reference: Instagram</p>
            </div>
            <div className="pt-2">
              <p className="text-sm text-muted-foreground">
                Total: {proportions.titles + proportions.views + proportions.shares}%
              </p>
            </div>
            <Button onClick={handleSaveProportions} className="w-full">
              Save Proportions
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Dialog>
  );
};
