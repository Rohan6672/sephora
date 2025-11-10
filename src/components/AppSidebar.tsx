import { TrendingUp, Sparkles } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import sephoraLogo from "@/assets/sephora-logo.png";
import sephoraStripes from "@/assets/sephora-stripes.png";

interface AppSidebarProps {
  activeView: "trends" | "discover";
  onViewChange: (view: "trends" | "discover") => void;
}

export function AppSidebar({ activeView, onViewChange }: AppSidebarProps) {
  return (
    <Sidebar 
      collapsible="icon"
      className="border-r"
    >
      <SidebarHeader className="border-b border-border bg-card relative z-10">
        <div className="px-6 py-5 flex items-center justify-center">
          <img src={sephoraLogo} alt="Sephora" className="h-12 w-auto" />
        </div>
        {/* Sephora signature stripes */}
        <div className="flex h-1.5">
          <div className="flex-1 bg-foreground"></div>
          <div className="flex-1 bg-background"></div>
          <div className="flex-1 bg-foreground"></div>
          <div className="flex-1 bg-background"></div>
          <div className="flex-1 bg-foreground"></div>
        </div>
      </SidebarHeader>
      <SidebarContent className="relative z-10 bg-card">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton 
                  onClick={() => onViewChange("trends")}
                  isActive={activeView === "trends"}
                >
                  <TrendingUp className="h-4 w-4" />
                  <span>Sephora Trends Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton 
                  onClick={() => onViewChange("discover")}
                  isActive={activeView === "discover"}
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Trend Discovery</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
