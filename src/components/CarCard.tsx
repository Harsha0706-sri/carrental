import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Car, Users, Fuel, Settings, Star } from 'lucide-react';
import { Car as CarType, formatPrice } from '@/data/cars';

interface CarCardProps {
  car: CarType;
  className?: string;
}

export default function CarCard({ car, className }: CarCardProps) {
  return (
    <Card className={`card-hover overflow-hidden ${className}`}>
      <div className="relative">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-background/90">
            {car.category}
          </Badge>
        </div>
        <div className="absolute top-4 right-4">
          <Badge variant="outline" className="bg-background/90">
            <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
            4.8
          </Badge>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-bold text-foreground">{car.name}</h3>
            <p className="text-muted-foreground text-sm">{car.year} • {car.brand}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span>{car.seats} Seats</span>
            </div>
            <div className="flex items-center gap-2">
              <Fuel className="w-4 h-4 text-primary" />
              <span>{car.fuelType}</span>
            </div>
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-primary" />
              <span>{car.transmission}</span>
            </div>
            <div className="flex items-center gap-2">
              <Car className="w-4 h-4 text-primary" />
              <span className={car.available ? 'text-success' : 'text-destructive'}>
                {car.available ? 'Available' : 'Booked'}
              </span>
            </div>
          </div>

          <p className="text-muted-foreground text-sm line-clamp-2">
            {car.description}
          </p>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-primary">
                {formatPrice(car.pricePerDay)}
              </p>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 space-y-2">
        <Link to={`/cars/${car.id}`} className="w-full">
          <Button className="w-full hero-gradient" disabled={!car.available}>
            {car.available ? 'View Details' : 'Currently Unavailable'}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}