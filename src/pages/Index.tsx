import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import SearchBar, { SearchFilters } from '@/components/SearchBar';
import CarCard from '@/components/CarCard';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { featuredCars } from '@/data/cars';
import { ArrowRight, CheckCircle, Users, Shield, Clock } from 'lucide-react';
import heroImg from '@/assets/hero-bg.jpg';

const Index = () => {
  const [searchFilters, setSearchFilters] = useState<SearchFilters | null>(null);
  const navigate = useNavigate();

  const handleSearch = (filters: SearchFilters) => {
    setSearchFilters(filters);
    // Navigate to cars page with filters
    navigate('/cars', { state: { searchFilters: filters } });
  };

  const features = [
    {
      icon: <CheckCircle className="w-8 h-8 text-primary" />,
      title: 'Verified Cars',
      description: 'All our vehicles are thoroughly inspected and verified for your safety.'
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support to assist you throughout your journey.'
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: 'Secure Booking',
      description: 'Safe and secure online booking with multiple payment options.'
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: 'Instant Booking',
      description: 'Book your car in minutes with instant confirmation and flexible cancellation.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImg})` }}
        />
        <div className="absolute inset-0 hero-gradient opacity-40" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Premium Car Rentals
              <span className="block text-primary-glow">Across India</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
              Experience comfort and reliability with our wide range of premium vehicles. 
              Book now and enjoy hassle-free travel at competitive prices.
            </p>
            
            {/* Search Bar */}
            <div className="mb-8">
              <SearchBar onSearch={handleSearch} />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/cars">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
                  Browse All Cars
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Cars
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our most popular vehicles, perfect for every journey and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/cars">
              <Button size="lg" className="hero-gradient font-semibold">
                View All Cars
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose RentCar?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide exceptional service and premium vehicles to make your journey memorable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center card-hover">
                <CardContent className="p-8">
                  <div className="mb-4 flex justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust RentCar for their travel needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
                Sign Up Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Fixed Book Now Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link to="/cars">
          <Button 
            size="lg" 
            className="hero-gradient font-semibold shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-3 rounded-full"
          >
            Book Now
          </Button>
        </Link>
      </div>

      <Footer />
    </div>
  );
};

export default Index;
