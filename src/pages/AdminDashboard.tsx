import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { cars, formatPrice } from '@/data/cars';
import { 
  Car, 
  Users, 
  Calendar, 
  DollarSign,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  BarChart3,
  TrendingUp
} from 'lucide-react';

export default function AdminDashboard() {
  const [selectedTab, setSelectedTab] = useState('overview');

  // Mock data for demonstration
  const stats = [
    {
      title: 'Total Cars',
      value: cars.length,
      icon: <Car className="w-6 h-6" />,
      change: '+2 this month',
      changeType: 'positive' as const
    },
    {
      title: 'Total Bookings',
      value: 847,
      icon: <Calendar className="w-6 h-6" />,
      change: '+12% this month',
      changeType: 'positive' as const
    },
    {
      title: 'Active Users',
      value: 1234,
      icon: <Users className="w-6 h-6" />,
      change: '+8% this month',
      changeType: 'positive' as const
    },
    {
      title: 'Revenue',
      value: '₹2,34,567',
      icon: <DollarSign className="w-6 h-6" />,
      change: '+15% this month',
      changeType: 'positive' as const
    }
  ];

  const recentBookings = [
    { id: '1', customer: 'Rahul Sharma', car: 'Hyundai Creta', date: '2024-01-15', status: 'confirmed', amount: '₹18,000' },
    { id: '2', customer: 'Priya Patel', car: 'Maruti Swift', date: '2024-01-14', status: 'pending', amount: '₹12,500' },
    { id: '3', customer: 'Amit Kumar', car: 'Mahindra Thar', date: '2024-01-13', status: 'completed', amount: '₹22,000' },
    { id: '4', customer: 'Sneha Gupta', car: 'Toyota Innova', date: '2024-01-12', status: 'confirmed', amount: '₹26,000' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-blue-100 text-blue-800">Confirmed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'cancelled':
        return <Badge className="bg-red-100 text-red-800">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-20">
        {/* Header */}
        <div className="bg-muted/30 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
                <p className="text-muted-foreground mt-2">Manage your car rental business</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Last updated</p>
                <p className="text-sm font-medium">Just now</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="cars">Cars</TabsTrigger>
              <TabsTrigger value="bookings">Bookings</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">
                            {stat.title}
                          </p>
                          <p className="text-2xl font-bold">{stat.value}</p>
                        </div>
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                          {stat.icon}
                        </div>
                      </div>
                      <div className="mt-4">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-success" />
                          <span className="text-sm text-success">{stat.change}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Bookings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentBookings.slice(0, 4).map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                          <div>
                            <p className="font-medium">{booking.customer}</p>
                            <p className="text-sm text-muted-foreground">{booking.car}</p>
                          </div>
                          <div className="text-right">
                            {getStatusBadge(booking.status)}
                            <p className="text-sm font-medium mt-1">{booking.amount}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Fleet Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span>Available Cars</span>
                        <span className="font-semibold text-success">{cars.filter(car => car.available).length}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Rented Cars</span>
                        <span className="font-semibold text-warning">{cars.filter(car => !car.available).length}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Total Fleet</span>
                        <span className="font-semibold">{cars.length}</span>
                      </div>
                      <div className="pt-4 border-t">
                        <div className="flex items-center justify-between">
                          <span>Fleet Utilization</span>
                          <span className="font-semibold text-primary">
                            {Math.round((cars.filter(car => !car.available).length / cars.length) * 100)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Cars Tab */}
            <TabsContent value="cars" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Manage Cars</h2>
                <Button className="hero-gradient">
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Car
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cars.map((car) => (
                  <Card key={car.id} className="card-hover">
                    <CardContent className="p-6">
                      <div className="relative mb-4">
                        <img
                          src={car.image}
                          alt={car.name}
                          className="w-full h-40 object-cover rounded-lg"
                        />
                        <div className="absolute top-2 right-2">
                          {car.available ? (
                            <Badge className="bg-success text-white">Available</Badge>
                          ) : (
                            <Badge className="bg-destructive text-white">Rented</Badge>
                          )}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="font-semibold">{car.name}</h3>
                        <p className="text-sm text-muted-foreground">{car.category} • {car.year}</p>
                        <p className="text-lg font-bold text-primary">{formatPrice(car.pricePerDay)}</p>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                        <Button size="sm" variant="outline" className="text-destructive hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Bookings Tab */}
            <TabsContent value="bookings" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Manage Bookings</h2>
                <div className="flex gap-2">
                  <Button variant="outline">Export</Button>
                  <Button variant="outline">Filter</Button>
                </div>
              </div>

              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b">
                        <tr>
                          <th className="text-left p-4">Customer</th>
                          <th className="text-left p-4">Car</th>
                          <th className="text-left p-4">Date</th>
                          <th className="text-left p-4">Amount</th>
                          <th className="text-left p-4">Status</th>
                          <th className="text-left p-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentBookings.map((booking) => (
                          <tr key={booking.id} className="border-b hover:bg-muted/30">
                            <td className="p-4 font-medium">{booking.customer}</td>
                            <td className="p-4">{booking.car}</td>
                            <td className="p-4">{booking.date}</td>
                            <td className="p-4 font-semibold">{booking.amount}</td>
                            <td className="p-4">{getStatusBadge(booking.status)}</td>
                            <td className="p-4">
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline">
                                  <CheckCircle className="w-4 h-4" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  <XCircle className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Manage Users</h2>
                <div className="flex gap-2">
                  <Button variant="outline">Export Users</Button>
                  <Button variant="outline">Send Newsletter</Button>
                </div>
              </div>

              <Card>
                <CardContent className="p-8 text-center">
                  <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">User Management</h3>
                  <p className="text-muted-foreground mb-6">
                    Connect to Supabase to enable user management, authentication, and customer data storage.
                  </p>
                  <Button className="hero-gradient">
                    Setup Database Integration
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
}