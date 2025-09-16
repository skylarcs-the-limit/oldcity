import { Bell, Search, User, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/enhanced-button";
import { Input } from "@/components/ui/input";

interface HeaderProps {
  userRiskScore?: number;
  portfolioRiskScore?: number;
  userName?: string;
}

export const Header = ({ userRiskScore = 7.2, portfolioRiskScore = 6.8, userName = "Alex" }: HeaderProps) => {
  return (
    <header className="w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container flex h-16 items-center justify-between px-6">
        {/* Left - Logo & User */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-8 w-8 text-primary" />
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              InvestAI
            </span>
          </div>
          <div className="text-sm text-muted-foreground">
            Welcome, {userName}
          </div>
        </div>

        {/* Center - Risk Scores */}
        <div className="flex items-center gap-6">
          <div className="glass-card px-4 py-2 rounded-lg">
            <div className="text-xs text-muted-foreground">Target Risk</div>
            <div className="text-sm font-semibold text-accent">{userRiskScore}</div>
          </div>
          <div className="glass-card px-4 py-2 rounded-lg">
            <div className="text-xs text-muted-foreground">Portfolio Risk</div>
            <div className="text-sm font-semibold text-primary">{portfolioRiskScore}</div>
          </div>
        </div>

        {/* Right - Search & Actions */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search investments..." 
              className="pl-9 w-64 bg-background/50"
            />
          </div>
          <Button variant="ghost" size="icon">
            <Bell className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};