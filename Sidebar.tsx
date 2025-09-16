import { 
  Home, 
  PieChart, 
  Building, 
  Coins, 
  TrendingUp, 
  Newspaper, 
  Settings,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/enhanced-button";
import { cn } from "@/lib/utils";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const sidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "portfolio", label: "Portfolio", icon: PieChart },
  { id: "stocks", label: "Stocks", icon: TrendingUp },
  { id: "realestate", label: "Real Estate", icon: Building },
  { id: "gold", label: "Gold", icon: Coins },
  { id: "chat", label: "AI Chat", icon: MessageSquare },
  { id: "news", label: "News", icon: Newspaper },
  { id: "misc", label: "Banking", icon: Settings },
];

export const Sidebar = ({ activeTab, onTabChange }: SidebarProps) => {
  return (
    <aside className="w-64 h-screen bg-background border-r border-border/40 flex flex-col">
      <div className="p-6">
        <nav className="space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "accent" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3 h-11",
                  isActive && "bg-primary/10 text-primary border border-primary/20"
                )}
                onClick={() => onTabChange(item.id)}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};