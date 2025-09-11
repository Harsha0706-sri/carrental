import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { cars, formatPrice, Car } from '@/data/cars';
import { 
  ArrowLeft, 
  Users, 
  Fuel, 
  Settings, 
  Calendar, 
  MapPin, 
  Star,
  Check,
  Shield,
  Phone
} from 'lucide-react';

export default function CarDetails() {
  const { id } = useParams<{ id: string }>();
  const [car, setCar] = useState<Car | null>(null);

  useEffect(() => {
    const foundCar = cars.find(c => c.id === id);
    setCar(foundCar || null);
  }, [id]);

  if (!car) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <Card className="text-center p-8">
            <CardContent>
              <h2 className="text-2xl font-semibold mb-4">Car Not Found</h2>
              <p className="text-muted-foreground mb-6">
                The car you're looking for doesn't exist or has been removed.
              </p>
              <Link to="/cars">
                <Button>Browse All Cars</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-20">
        {/* Back Button */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link to="/cars">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Cars
            </Button>
          </Link>
        </div>

        {/* Car Details */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Section */}
            <div className="space-y-4">
              <div className="relative">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-background/90">
                    {car.category}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="outline" className="bg-background/90">
                    <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
                    4.8 (124 reviews)
                  </Badge>
                </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">{car.name}</h1>
                <p className="text-lg text-muted-foreground">{car.year} • {car.brand} {car.model}</p>
              </div>

              <div className="text-3xl font-bold text-primary">
                {formatPrice(car.pricePerDay)}
              </div>

              {/* Specifications */}
              <Card>
                <CardHeader>
                  <CardTitle>Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">{car.seats} Seats</p>
                        <p className="text-sm text-muted-foreground">Capacity</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Fuel className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">{car.fuelType}</p>
                        <p className="text-sm text-muted-foreground">Fuel Type</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Settings className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">{car.transmission}</p>
                        <p className="text-sm text-muted-foreground">Transmission</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">{car.year}</p>
                        <p className="text-sm text-muted-foreground">Model Year</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {car.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-success" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle>About this car</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{car.description}</p>
                </CardContent>
              </Card>

              {/* Booking Actions */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="w-4 h-4 text-success" />
                  <span className={car.available ? 'text-success' : 'text-destructive'}>
                    {car.available ? 'Available for booking' : 'Currently unavailable'}
                  </span>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to={`/book/${car.id}`} className="flex-1">
                    <Button 
                      size="lg" 
                      className="w-full hero-gradient font-semibold"
                      disabled={!car.available}
                    >
                      Book Now
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call Us
                  </Button>
                </div>
              </div>

              {/* Additional Info */}
              <Card className="bg-muted/30">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Pickup Location</p>
                      <p className="text-sm text-muted-foreground">
                        Available at all major locations across the city
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}