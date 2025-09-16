import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/enhanced-button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Square, TrendingUp, Filter } from "lucide-react";

interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: string;
  roi: number;
  image: string;
  features: string[];
}

const mockProperties: Property[] = [
  {
    id: "1",
    title: "Modern Downtown Condo",
    price: 450000,
    location: "Manhattan, NY",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    type: "Condo",
    roi: 8.5,
    image: "/placeholder.svg",
    features: ["Pool", "Gym", "Doorman"]
  },
  {
    id: "2",
    title: "Family Suburban Home",
    price: 320000,
    location: "Austin, TX",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2400,
    type: "House",
    roi: 12.3,
    image: "/placeholder.svg",
    features: ["Garden", "Garage", "Pool"]
  },
  {
    id: "3",
    title: "Investment Duplex",
    price: 280000,
    location: "Denver, CO",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1800,
    type: "Duplex",
    roi: 15.2,
    image: "/placeholder.svg",
    features: ["Rental Income", "Corner Lot"]
  },
  {
    id: "4",
    title: "Luxury Penthouse",
    price: 1200000,
    location: "Miami, FL",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2800,
    type: "Penthouse",
    roi: 6.8,
    image: "/placeholder.svg",
    features: ["Ocean View", "Balcony", "Concierge"]
  }
];

export const RealEstatePage = () => {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(mockProperties);
  const [filters, setFilters] = useState({
    minPrice: "",
    maxPrice: "",
    location: "",
    propertyType: "",
    minBedrooms: "",
    minROI: ""
  });

  const applyFilters = () => {
    let filtered = properties.filter(property => {
      return (
        (!filters.minPrice || property.price >= parseInt(filters.minPrice)) &&
        (!filters.maxPrice || property.price <= parseInt(filters.maxPrice)) &&
        (!filters.location || property.location.toLowerCase().includes(filters.location.toLowerCase())) &&
        (!filters.propertyType || property.type === filters.propertyType) &&
        (!filters.minBedrooms || property.bedrooms >= parseInt(filters.minBedrooms)) &&
        (!filters.minROI || property.roi >= parseFloat(filters.minROI))
      );
    });
    setFilteredProperties(filtered);
  };

  const clearFilters = () => {
    setFilters({
      minPrice: "",
      maxPrice: "",
      location: "",
      propertyType: "",
      minBedrooms: "",
      minROI: ""
    });
    setFilteredProperties(properties);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Real Estate Investments</h1>
          <p className="text-muted-foreground mt-2">
            AI-powered property recommendations with ROI analysis
          </p>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          {filteredProperties.length} Properties
        </Badge>
      </div>

      {/* Filters Section */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Property Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <Input
              placeholder="Min Price"
              value={filters.minPrice}
              onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
              type="number"
            />
            <Input
              placeholder="Max Price"
              value={filters.maxPrice}
              onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
              type="number"
            />
            <Input
              placeholder="Location"
              value={filters.location}
              onChange={(e) => setFilters({...filters, location: e.target.value})}
            />
            <Select value={filters.propertyType} onValueChange={(value) => setFilters({...filters, propertyType: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Property Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="House">House</SelectItem>
                <SelectItem value="Condo">Condo</SelectItem>
                <SelectItem value="Duplex">Duplex</SelectItem>
                <SelectItem value="Penthouse">Penthouse</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filters.minBedrooms} onValueChange={(value) => setFilters({...filters, minBedrooms: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Min Bedrooms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1+</SelectItem>
                <SelectItem value="2">2+</SelectItem>
                <SelectItem value="3">3+</SelectItem>
                <SelectItem value="4">4+</SelectItem>
              </SelectContent>
            </Select>
            <Input
              placeholder="Min ROI %"
              value={filters.minROI}
              onChange={(e) => setFilters({...filters, minROI: e.target.value})}
              type="number"
              step="0.1"
            />
          </div>
          <div className="flex gap-3 mt-4">
            <Button onClick={applyFilters} variant="hero">
              Apply Filters
            </Button>
            <Button onClick={clearFilters} variant="outline">
              Clear All
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <Card key={property.id} className="glass-card hover-scale">
            <div className="relative">
              <img 
                src={property.image} 
                alt={property.title}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <Badge 
                className="absolute top-3 right-3 bg-success/90"
              >
                {property.roi}% ROI
              </Badge>
            </div>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-start justify-between">
                <span className="text-lg">{property.title}</span>
                <span className="text-xl font-bold text-primary">
                  ${property.price.toLocaleString()}
                </span>
              </CardTitle>
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{property.location}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <Bed className="h-4 w-4" />
                  <span>{property.bedrooms} bed</span>
                </div>
                <div className="flex items-center gap-1">
                  <Bath className="h-4 w-4" />
                  <span>{property.bathrooms} bath</span>
                </div>
                <div className="flex items-center gap-1">
                  <Square className="h-4 w-4" />
                  <span>{property.sqft} sqft</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1">
                {property.features.map((feature, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <Badge variant="outline">{property.type}</Badge>
                <div className="flex items-center gap-1 text-success">
                  <TrendingUp className="h-4 w-4" />
                  <span className="font-semibold">{property.roi}% ROI</span>
                </div>
              </div>

              <Button className="w-full" variant="hero">
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <Card className="glass-card">
          <CardContent className="text-center py-12">
            <h3 className="text-lg font-semibold mb-2">No Properties Found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters to see more properties.
            </p>
            <Button onClick={clearFilters} variant="outline">
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};