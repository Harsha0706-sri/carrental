import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Search, MapPin, Calendar, Car } from 'lucide-react';
import { carCategories } from '@/data/cars';

interface SearchBarProps {
  onSearch?: (filters: SearchFilters) => void;
  className?: string;
}

export interface SearchFilters {
  location: string;
  pickupDate: string;
  returnDate: string;
  carType: string;
}

export default function SearchBar({ onSearch, className }: SearchBarProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    location: '',
    pickupDate: '',
    returnDate: '',
    carType: '',
  });

  const handleSearch = () => {
    onSearch?.(filters);
  };

  const handleInputChange = (field: keyof SearchFilters, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card className={`glass-effect ${className}`}>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {/* Pickup Location */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Pickup Location
            </label>
            <Input
              placeholder="Enter city or location"
              value={filters.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              className="bg-background/50"
            />
          </div>

          {/* Pickup Date */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Pickup Date
            </label>
            <Input
              type="date"
              value={filters.pickupDate}
              onChange={(e) => handleInputChange('pickupDate', e.target.value)}
              className="bg-background/50"
            />
          </div>

          {/* Return Date */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Return Date
            </label>
            <Input
              type="date"
              value={filters.returnDate}
              onChange={(e) => handleInputChange('returnDate', e.target.value)}
              className="bg-background/50"
            />
          </div>

          {/* Car Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Car className="w-4 h-4 text-primary" />
              Car Type
            </label>
            <Select onValueChange={(value) => handleInputChange('carType', value)}>
              <SelectTrigger className="bg-background/50">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {carCategories.filter(cat => cat !== 'All').map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <Button 
              onClick={handleSearch}
              className="w-full hero-gradient font-semibold"
              size="lg"
            >
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}