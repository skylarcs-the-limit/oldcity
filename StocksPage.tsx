import { useState } from "react";
import { TrendingUp, Filter, Search, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/enhanced-button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { calculateStockValuation, StockData } from "@/utils/algorithms";

const mockStocks: StockData[] = [
  {
    symbol: "AAPL",
    currentPrice: 150,
    fcf: [45000, 47000, 52000, 58000, 62000, 65000, 68000, 72000, 75000, 78000],
    pe: 25,
    ps: 6,
    marketCap: 2400000
  },
  {
    symbol: "GOOGL", 
    currentPrice: 2500,
    fcf: [30000, 32000, 35000, 40000, 45000, 48000, 52000, 55000, 58000, 61000],
    pe: 22,
    ps: 5,
    marketCap: 1600000
  },
  {
    symbol: "MSFT",
    currentPrice: 300,
    fcf: [25000, 28000, 32000, 36000, 40000, 44000, 48000, 52000, 56000, 60000],
    pe: 28,
    ps: 8,
    marketCap: 2200000
  }
];

export const StocksPage = () => {
  const [investmentType, setInvestmentType] = useState<'suggestions' | 'automated' | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const renderStockSuggestions = () => {
    const filteredStocks = mockStocks.filter(stock => 
      stock.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Stock Recommendations</h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search stocks..." 
                className="pl-9 w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="glass" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid gap-4">
          {filteredStocks.map((stock) => {
            const valuation = calculateStockValuation(stock);
            
            return (
              <Card key={stock.symbol} className="glass-card">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {stock.symbol}
                        {valuation.shouldInvest && (
                          <Badge variant="secondary" className="bg-profit/20 text-profit">
                            BUY
                          </Badge>
                        )}
                      </CardTitle>
                      <p className="text-muted-foreground">Current Price: ${stock.currentPrice}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        ${valuation.weightedValue.toFixed(0)}
                      </div>
                      <p className="text-sm text-muted-foreground">Fair Value</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">DCF Value</div>
                      <div className="font-semibold">${valuation.dcfValue.toFixed(0)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Market Value</div>
                      <div className="font-semibold">${valuation.marketValue.toFixed(0)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Margin of Safety</div>
                      <div className={`font-semibold ${valuation.marginOfSafety > 20 ? 'text-profit' : valuation.marginOfSafety > 0 ? 'text-warning' : 'text-loss'}`}>
                        {valuation.marginOfSafety.toFixed(1)}%
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">P/E Ratio</div>
                      <div className="font-semibold">{stock.pe}</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    {valuation.shouldInvest ? (
                      <Button variant="profit" size="sm">
                        Add to Portfolio
                      </Button>
                    ) : (
                      <Button variant="outline" size="sm" disabled>
                        Overvalued
                      </Button>
                    )}
                    <Button variant="glass" size="sm">
                      View Analysis
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  };

  if (investmentType === 'automated') {
    return (
      <div className="space-y-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ExternalLink className="h-5 w-5" />
              Automated Trading
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Redirecting you to our partner platform for automated trading services.
            </p>
            <Button variant="hero" className="w-full" onClick={() => window.open('https://finstocks.ai', '_blank')}>
              Continue to FinStocks.ai
            </Button>
            <Button variant="ghost" onClick={() => setInvestmentType(null)}>
              Back to Options
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (investmentType === 'suggestions') {
    return renderStockSuggestions();
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Stock Investments</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Choose your investment approach. Get AI-powered suggestions based on our DCF valuation model, 
          or use automated trading for hands-free investing.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <Card className="glass-card hover:scale-105 transition-transform cursor-pointer" 
              onClick={() => setInvestmentType('suggestions')}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              AI Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Get personalized stock recommendations using our advanced DCF valuation algorithm 
              with margin of safety analysis.
            </p>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• 10-year FCF projections</li>
              <li>• Terminal value calculations</li>
              <li>• Market-based valuations</li>
              <li>• 20% margin of safety</li>
            </ul>
            <Button variant="hero" className="w-full">
              Get Suggestions
            </Button>
          </CardContent>
        </Card>

        <Card className="glass-card hover:scale-105 transition-transform cursor-pointer" 
              onClick={() => setInvestmentType('automated')}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ExternalLink className="h-5 w-5 text-accent" />
              Automated Trading
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Let our AI handle your trading with automated strategies 
              powered by machine learning algorithms.
            </p>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Algorithmic trading</li>
              <li>• Risk management</li>
              <li>• 24/7 monitoring</li>
              <li>• Performance optimization</li>
            </ul>
            <Button variant="accent" className="w-full">
              Start Automated Trading
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};