import { TrendingUp, PieChart as PieChartIcon, History } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Investment {
  name: string;
  amount: number;
  percentage: number;
  return: number;
  type: 'stocks' | 'realestate' | 'gold' | 'crypto' | 'fd' | 'savings';
}

const mockInvestments: Investment[] = [
  { name: "Tech Stocks", amount: 45000, percentage: 30.5, return: 18.2, type: 'stocks' },
  { name: "Real Estate", amount: 38000, percentage: 25.8, return: 8.5, type: 'realestate' },
  { name: "Gold Holdings", amount: 22000, percentage: 14.9, return: 6.8, type: 'gold' },
  { name: "Crypto Portfolio", amount: 18000, percentage: 12.2, return: 24.1, type: 'crypto' },
  { name: "Fixed Deposits", amount: 15000, percentage: 10.2, return: 7.2, type: 'fd' },
  { name: "Savings Account", amount: 9500, percentage: 6.4, return: 3.5, type: 'savings' },
];

const typeColors = {
  stocks: 'bg-blue-500',
  realestate: 'bg-green-500', 
  gold: 'bg-yellow-500',
  crypto: 'bg-purple-500',
  fd: 'bg-orange-500',
  savings: 'bg-gray-500'
};

export const PortfolioOverview = () => {
  const totalCagr = 12.4;
  const totalValue = mockInvestments.reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <div className="space-y-6">
      {/* Portfolio Header */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Portfolio CAGR</CardTitle>
            <TrendingUp className="h-4 w-4 text-profit" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-profit">{totalCagr}%</div>
            <p className="text-sm text-muted-foreground">Annualized returns</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Diversification Score</CardTitle>
            <PieChartIcon className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">8.2/10</div>
            <p className="text-sm text-muted-foreground">Well diversified</p>
          </CardContent>
        </Card>
      </div>

      {/* Diversification Breakdown */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PieChartIcon className="h-5 w-5" />
            Portfolio Diversification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockInvestments.map((investment, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${typeColors[investment.type]}`} />
                  <span className="font-medium">{investment.name}</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold">${investment.amount.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">{investment.percentage}%</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Progress value={investment.percentage} className="flex-1" />
                <span className={`text-sm font-medium ${investment.return > 10 ? 'text-profit' : investment.return > 5 ? 'text-primary' : 'text-muted-foreground'}`}>
                  +{investment.return}%
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Investment History */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Investment History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="current" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="current">Current Investments</TabsTrigger>
              <TabsTrigger value="past">Past Investments</TabsTrigger>
            </TabsList>
            <TabsContent value="current" className="space-y-4">
              <div className="text-sm text-muted-foreground">
                Active investments performing at {totalCagr}% average CAGR
              </div>
              {mockInvestments.slice(0, 3).map((investment, index) => (
                <div key={index} className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                  <div>
                    <div className="font-medium">{investment.name}</div>
                    <div className="text-sm text-muted-foreground">Since 2023</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">${investment.amount.toLocaleString()}</div>
                    <div className="text-sm text-profit">+{investment.return}%</div>
                  </div>
                </div>
              ))}
            </TabsContent>
            <TabsContent value="past" className="space-y-4">
              <div className="text-sm text-muted-foreground">
                Completed investments with realized gains
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
                <div>
                  <div className="font-medium">Banking Stocks</div>
                  <div className="text-sm text-muted-foreground">Sold in 2023</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">$28,000</div>
                  <div className="text-sm text-profit">+15.6%</div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};