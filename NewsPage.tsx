import React, { useEffect } from "react";
import { ExternalLink, Newspaper, Globe } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/enhanced-button";

const NewsPage = () => {
  useEffect(() => {
    // Auto-redirect to Economic Times after 3 seconds
    const timer = setTimeout(() => {
      window.open("https://economictimes.indiatimes.com/markets", "_blank");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const redirectToEconomicTimes = () => {
    window.open("https://economictimes.indiatimes.com/markets", "_blank");
  };

  const newsLinks = [
    {
      name: "Economic Times - Markets",
      url: "https://economictimes.indiatimes.com/markets",
      description: "Latest market news and financial updates"
    },
    {
      name: "Economic Times - Investment",
      url: "https://economictimes.indiatimes.com/wealth",
      description: "Investment advice and wealth management"
    },
    {
      name: "MoneyControl",
      url: "https://www.moneycontrol.com/news/",
      description: "Comprehensive financial news and analysis"
    },
    {
      name: "LiveMint",
      url: "https://www.livemint.com/market",
      description: "Market insights and business news"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Newspaper className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold">Financial News</h1>
      </div>

      {/* Auto-redirect Notice */}
      <Card className="border-l-4 border-l-primary bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Redirecting to Economic Times...
          </CardTitle>
          <CardDescription>
            You will be automatically redirected to Economic Times Markets section in a few seconds.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={redirectToEconomicTimes}
            className="gap-2"
            variant="hero"
          >
            <ExternalLink className="h-4 w-4" />
            Go to Economic Times Now
          </Button>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Access Links</CardTitle>
            <CardDescription>
              Access popular financial news sources directly
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {newsLinks.map((link, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div>
                  <p className="font-medium">{link.name}</p>
                  <p className="text-sm text-muted-foreground">{link.description}</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open(link.url, "_blank")}
                  className="gap-1"
                >
                  <ExternalLink className="h-3 w-3" />
                  Visit
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Why Economic Times?</CardTitle>
            <CardDescription>
              Your trusted source for financial information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <div>
                <p className="font-medium">Real-time Market Data</p>
                <p className="text-sm text-muted-foreground">Live stock prices and market movements</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <div>
                <p className="font-medium">Expert Analysis</p>
                <p className="text-sm text-muted-foreground">In-depth market analysis and insights</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <div>
                <p className="font-medium">Investment Guidance</p>
                <p className="text-sm text-muted-foreground">Professional investment advice and tips</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <div>
                <p className="font-medium">Breaking News</p>
                <p className="text-sm text-muted-foreground">Latest updates affecting markets</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Countdown Display */}
      <Card className="text-center">
        <CardContent className="p-6">
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Newspaper className="h-4 w-4" />
            <p>If not redirected automatically, click the button above to access Economic Times Markets</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NewsPage;