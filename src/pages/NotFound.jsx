import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Car, Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-20 flex min-h-[80vh] items-center justify-center">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <Car className="w-12 h-12 text-primary" />
          </div>
          
          <Card>
            <CardContent className="p-8">
              <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Oops! Page Not Found
              </h2>
              <p className="text-muted-foreground mb-8">
                The page you're looking for doesn't exist or has been moved. 
                Let's get you back on the road!
              </p>
              
              <div className="space-y-4">
                <Link to="/">
                  <Button className="w-full hero-gradient font-semibold">
                    <Home className="w-4 h-4 mr-2" />
                    Go to Homepage
                  </Button>
                </Link>
                <Link to="/cars">
                  <Button variant="outline" className="w-full">
                    Browse Cars
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default NotFound;
