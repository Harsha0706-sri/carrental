import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  Package, 
  Calendar, 
  MapPin, 
  Car,
  CheckCircle,
  XCircle,
  Clock,
  ArrowLeft
} from 'lucide-react';

interface Order {
  id: string;
  carName: string;
  carImage: string;
  pickupDate: string;
  returnDate: string;
  pickupLocation: string;
  totalAmount: number;
  status: 'booked' | 'cancelled' | 'completed';
  bookingDate: string;
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Mock orders data - in real app, this would come from API/database
    const mockOrders: Order[] = [
      {
        id: 'ORD-001',
        carName: 'Toyota Innova Crysta',
        carImage: '/src/assets/toyota-innova.jpg',
        pickupDate: '2024-01-20',
        returnDate: '2024-01-25',
        pickupLocation: 'MG Road, Vijayawada',
        totalAmount: 25000,
        status: 'booked',
        bookingDate: '2024-01-15'
      },
      {
        id: 'ORD-002',
        carName: 'Hyundai Creta',
        carImage: '/src/assets/hyundai-creta.jpg',
        pickupDate: '2024-01-10',
        returnDate: '2024-01-12',
        pickupLocation: 'Labbipet, Vijayawada',
        totalAmount: 8000,
        status: 'completed',
        bookingDate: '2024-01-08'
      },
      {
        id: 'ORD-003',
        carName: 'Maruti Swift',
        carImage: '/src/assets/maruti-swift.jpg',
        pickupDate: '2024-01-30',
        returnDate: '2024-02-02',
        pickupLocation: 'Benz Circle, Vijayawada',
        totalAmount: 6000,
        status: 'cancelled',
        bookingDate: '2024-01-12'
      }
    ];
    setOrders(mockOrders);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'booked':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4 text-destructive" />;
      case 'completed':
        return <Clock className="w-4 h-4 text-muted-foreground" />;
      default:
        return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case 'booked':
        return 'default';
      case 'cancelled':
        return 'destructive';
      case 'completed':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-20">
        {/* Back Button */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Header */}
        <section className="py-12 hero-gradient">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              My Orders
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Track and manage your car rental bookings
            </p>
          </div>
        </section>

        {/* Orders List */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {orders.length === 0 ? (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-2xl font-semibold mb-2">No Orders Found</h2>
                <p className="text-muted-foreground mb-6">
                  You haven't made any bookings yet. Start exploring our cars!
                </p>
                <Link to="/cars">
                  <Button className="hero-gradient font-semibold">
                    Browse Cars
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <Card key={order.id} className="card-hover">
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <Car className="w-5 h-5" />
                            Order #{order.id}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">
                            Booked on {new Date(order.bookingDate).toLocaleDateString('en-IN')}
                          </p>
                        </div>
                        <Badge variant={getStatusVariant(order.status)} className="w-fit">
                          {getStatusIcon(order.status)}
                          <span className="ml-1 capitalize">{order.status}</span>
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        {/* Car Image & Info */}
                        <div className="lg:col-span-1">
                          <div className="flex lg:flex-col gap-4">
                            <img
                              src={order.carImage}
                              alt={order.carName}
                              className="w-24 h-20 lg:w-full lg:h-32 object-cover rounded-lg"
                            />
                            <div className="lg:text-center">
                              <h3 className="font-semibold">{order.carName}</h3>
                              <p className="text-sm text-muted-foreground">
                                Total: ₹{order.totalAmount.toLocaleString('en-IN')}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Booking Details */}
                        <div className="lg:col-span-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2 text-sm font-medium">
                                <Calendar className="w-4 h-4 text-primary" />
                                Pickup Date
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {new Date(order.pickupDate).toLocaleDateString('en-IN')}
                              </p>
                            </div>
                            
                            <div className="space-y-2">
                              <div className="flex items-center gap-2 text-sm font-medium">
                                <Calendar className="w-4 h-4 text-primary" />
                                Return Date
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {new Date(order.returnDate).toLocaleDateString('en-IN')}
                              </p>
                            </div>

                            <div className="space-y-2">
                              <div className="flex items-center gap-2 text-sm font-medium">
                                <MapPin className="w-4 h-4 text-primary" />
                                Pickup Location
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {order.pickupLocation}
                              </p>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex flex-wrap gap-2 mt-6">
                            {order.status === 'booked' && (
                              <>
                                <Button variant="outline" size="sm">
                                  View Details
                                </Button>
                                <Button variant="outline" size="sm" className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground">
                                  Cancel Booking
                                </Button>
                              </>
                            )}
                            {order.status === 'completed' && (
                              <Button variant="outline" size="sm">
                                Book Again
                              </Button>
                            )}
                            {order.status === 'cancelled' && (
                              <Button variant="outline" size="sm">
                                Book Similar Car
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}