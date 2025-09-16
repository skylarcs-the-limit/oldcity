import React, { useState } from "react";
import { Button } from "@/components/ui/enhanced-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Coins, TrendingUp, Star, ShoppingCart, PlusCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const GoldPage = () => {
  const { toast } = useToast();
  const [showInvestmentForm, setShowInvestmentForm] = useState(false);
  const [investmentData, setInvestmentData] = useState({
    type: "",
    amount: "",
    purity: "",
    quantity: "",
    vendor: ""
  });

  const goldCAGR = 12.8; // Mock CAGR data

  const ornaments = [
    {
      id: 1,
      name: "Traditional Gold Necklace",
      price: 45000,
      purity: "22K",
      weight: "25g",
      image: "/placeholder.svg",
      rating: 4.8,
      discount: 15
    },
    {
      id: 2,
      name: "Diamond Gold Earrings",
      price: 28000,
      purity: "18K",
      weight: "12g",
      image: "/placeholder.svg",
      rating: 4.9,
      discount: 10
    },
    {
      id: 3,
      name: "Gold Bangles Set",
      price: 65000,
      purity: "22K",
      weight: "40g",
      image: "/placeholder.svg",
      rating: 4.7,
      discount: 20
    },
    {
      id: 4,
      name: "Gold Pendant Chain",
      price: 35000,
      purity: "22K",
      weight: "18g",
      image: "/placeholder.svg",
      rating: 4.6,
      discount: 8
    }
  ];

  const goldAds = [
    {
      id: 1,
      title: "Diwali Special - 25% Off",
      description: "Limited time offer on all gold jewelry",
      vendor: "Tanishq",
      discount: "25%"
    },
    {
      id: 2,
      title: "Digital Gold Investment",
      description: "Start with ₹1 - Zero making charges",
      vendor: "Paytm Gold",
      discount: "0% Charges"
    },
    {
      id: 3,
      title: "Gold Coins & Bars",
      description: "999 purity certified gold",
      vendor: "MMTC-PAMP",
      discount: "₹500 Off"
    }
  ];

  const handleInvestmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Investment Added Successfully",
      description: `Added ${investmentData.type} investment of ₹${investmentData.amount}`,
    });
    setShowInvestmentForm(false);
    setInvestmentData({ type: "", amount: "", purity: "", quantity: "", vendor: "" });
  };

  const handlePurchase = (ornament: any) => {
    toast({
      title: "Added to Cart",
      description: `${ornament.name} added to your cart`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header with CAGR */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Coins className="h-8 w-8 text-yellow-500" />
          <h1 className="text-3xl font-bold">Gold Investments</h1>
        </div>
        <Card className="w-48">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 text-green-600">
              <TrendingUp className="h-4 w-4" />
              <span className="text-xl font-bold">{goldCAGR}%</span>
            </div>
            <p className="text-sm text-muted-foreground">Gold CAGR Returns</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Content - Ornaments */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Gold Ornaments for Purchase</h2>
            <Button 
              onClick={() => setShowInvestmentForm(true)}
              className="gap-2"
              variant="hero"
            >
              <PlusCircle className="h-4 w-4" />
              Add Investment
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ornaments.map((ornament) => (
              <Card key={ornament.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                  <Coins className="h-16 w-16 text-white/80" />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{ornament.name}</CardTitle>
                      <CardDescription>
                        {ornament.purity} • {ornament.weight}
                      </CardDescription>
                    </div>
                    {ornament.discount > 0 && (
                      <Badge variant="destructive">{ornament.discount}% OFF</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{ornament.rating}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">₹{ornament.price.toLocaleString()}</p>
                      {ornament.discount > 0 && (
                        <p className="text-sm text-muted-foreground line-through">
                          ₹{Math.round(ornament.price * (1 + ornament.discount / 100)).toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>
                  <Button 
                    onClick={() => handlePurchase(ornament)}
                    className="w-full gap-2"
                    variant="profit"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sidebar - Advertisements */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Gold Offers & Deals</h3>
          {goldAds.map((ad) => (
            <Card key={ad.id} className="border-l-4 border-l-yellow-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{ad.title}</CardTitle>
                <Badge variant="secondary" className="w-fit">
                  {ad.discount}
                </Badge>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-2">{ad.description}</p>
                <p className="text-xs font-medium text-primary">{ad.vendor}</p>
                <Button size="sm" className="w-full mt-2" variant="outline">
                  View Offer
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Investment Form Modal */}
      {showInvestmentForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md m-4">
            <CardHeader>
              <CardTitle>Add Gold Investment</CardTitle>
              <CardDescription>
                Add a new gold investment to your portfolio
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleInvestmentSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Investment Type</Label>
                  <Select
                    value={investmentData.type}
                    onValueChange={(value) => setInvestmentData(prev => ({ ...prev, type: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="physical">Physical Gold</SelectItem>
                      <SelectItem value="digital">Digital Gold</SelectItem>
                      <SelectItem value="ornaments">Gold Ornaments</SelectItem>
                      <SelectItem value="coins">Gold Coins</SelectItem>
                      <SelectItem value="etf">Gold ETF</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="amount">Investment Amount (₹)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="Enter amount"
                    value={investmentData.amount}
                    onChange={(e) => setInvestmentData(prev => ({ ...prev, amount: e.target.value }))}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="purity">Gold Purity</Label>
                  <Select
                    value={investmentData.purity}
                    onValueChange={(value) => setInvestmentData(prev => ({ ...prev, purity: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select purity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="24k">24K (99.9%)</SelectItem>
                      <SelectItem value="22k">22K (91.6%)</SelectItem>
                      <SelectItem value="18k">18K (75%)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity (grams)</Label>
                  <Input
                    id="quantity"
                    type="number"
                    placeholder="Enter quantity in grams"
                    value={investmentData.quantity}
                    onChange={(e) => setInvestmentData(prev => ({ ...prev, quantity: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="vendor">Vendor/Platform</Label>
                  <Input
                    id="vendor"
                    placeholder="e.g., Tanishq, Paytm Gold"
                    value={investmentData.vendor}
                    onChange={(e) => setInvestmentData(prev => ({ ...prev, vendor: e.target.value }))}
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1" variant="profit">
                    Add Investment
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowInvestmentForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default GoldPage;