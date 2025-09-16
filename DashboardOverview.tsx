import { TrendingUp, TrendingDown, DollarSign, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/enhanced-button";

interface DashboardOverviewProps {
  totalInvestment?: number;
  currentValue?: number;
  cagr?: number;
  riskScore?: number;
}

export const DashboardOverview = ({ 
  totalInvestment = 125000, 
  currentValue = 147500, 
  cagr = 12.4,
  riskScore = 6.8 
}: DashboardOverviewProps) => {
  const profit = currentValue - totalInvestment;
  const profitPercentage = ((profit / totalInvestment) * 100);
  const isProfit = profit > 0;

  return (
    <div className="space-y-6">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Investment</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalInvestment.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Value</CardTitle>
            {isProfit ? (
              <TrendingUp className="h-4 w-4 text-profit" />
            ) : (
              <TrendingDown className="h-4 w-4 text-loss" />
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${currentValue.toLocaleString()}</div>
            <p className={`text-sm ${isProfit ? 'text-profit' : 'text-loss'}`}>
              {isProfit ? '+' : ''}{profit.toLocaleString()} ({profitPercentage.toFixed(1)}%)
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CAGR Returns</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{cagr}%</div>
            <p className="text-sm text-muted-foreground">Annual growth</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Score</CardTitle>
            <Target className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{riskScore}/10</div>
            <p className="text-sm text-muted-foreground">Portfolio risk</p>
          </CardContent>
        </Card>
      </div>

      {/* AI Investment Chat */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            AI Investment Assistant
            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">Smart</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm text-muted-foreground mb-3">
              Tell me how much you want to invest and I'll suggest the best opportunities based on your risk profile.
            </p>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="I want to invest $5,000 in..." 
                className="flex-1 bg-background border border-border rounded-md px-3 py-2 text-sm"
              />
              <Button variant="hero" size="sm">
                Get Suggestions
              </Button>
            </div>
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <Button variant="glass" size="sm">Invest $1,000</Button>
            <Button variant="glass" size="sm">Invest $5,000</Button>
            <Button variant="glass" size="sm">Invest $10,000</Button>
            <Button variant="glass" size="sm">Rebalance Portfolio</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};