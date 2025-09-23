import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Users, Target, Award, Heart, MapPin, Phone, Mail } from 'lucide-react';

export default function About() {
  const stats = [
    { number: '10,000+', label: 'Happy Customers' },
    { number: '500+', label: 'Premium Cars' },
    { number: '50+', label: 'Cities Covered' },
    { number: '99.9%', label: 'Customer Satisfaction' },
  ];

  const team = [
    {
      name: 'Rajesh Kumar',
      position: 'CEO & Founder',
      description: 'Visionary leader with 15+ years in automotive industry.',
    },
    {
      name: 'Priya Sharma',
      position: 'Head of Operations',
      description: 'Ensuring seamless car rental experience across India.',
    },
    {
      name: 'Amit Patel',
      position: 'Technical Director',
      description: 'Building cutting-edge technology for better user experience.',
    },
    {
      name: 'Sneha Gupta',
      position: 'Customer Success Manager',
      description: 'Dedicated to providing exceptional customer support.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 hero-gradient">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              About RentCar
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Your trusted partner in mobility solutions across India. 
              We're committed to providing premium car rental services with exceptional customer experience.
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <Card className="card-hover">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <Target className="w-8 h-8 text-primary mr-3" />
                    <h2 className="text-2xl font-bold">Our Mission</h2>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    To revolutionize the car rental industry in India by providing premium, 
                    reliable, and affordable mobility solutions. We strive to make car rentals 
                    accessible, convenient, and trustworthy for every Indian traveler.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-hover">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <Award className="w-8 h-8 text-primary mr-3" />
                    <h2 className="text-2xl font-bold">Our Vision</h2>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    To become India's most trusted and preferred car rental platform, 
                    connecting travelers with premium vehicles while setting new standards 
                    for safety, quality, and customer satisfaction in the mobility sector.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Story</h2>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <Card className="card-hover">
                <CardContent className="p-8">
                  <div className="prose prose-lg max-w-none text-muted-foreground">
                    <p className="mb-6">
                      Founded in 2020, RentCar emerged from a simple vision: to make premium car rentals 
                      accessible and affordable for every Indian. What started as a small startup in Mumbai 
                      has now grown into one of India's leading car rental platforms.
                    </p>
                    <p className="mb-6">
                      Our founders, experienced professionals from the automotive and technology sectors, 
                      recognized the gap in India's car rental market. Traditional rental services were 
                      often unreliable, expensive, or limited in their offerings. We set out to change that.
                    </p>
                    <p className="mb-6">
                      Today, RentCar operates in over 50 cities across India, offering everything from 
                      budget-friendly hatchbacks to luxury SUVs. Our technology-driven approach ensures 
                      seamless booking experiences, while our commitment to quality guarantees that every 
                      vehicle meets our stringent safety and maintenance standards.
                    </p>
                    <p>
                      We're proud to have served over 10,000 satisfied customers and continue to expand 
                      our services to make mobility accessible to everyone, everywhere in India.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Values</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center card-hover">
                <CardContent className="p-8">
                  <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Customer First</h3>
                  <p className="text-muted-foreground">
                    Every decision we make is centered around providing the best possible 
                    experience for our customers.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center card-hover">
                <CardContent className="p-8">
                  <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Quality Excellence</h3>
                  <p className="text-muted-foreground">
                    We maintain the highest standards in vehicle quality, safety, 
                    and service delivery.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center card-hover">
                <CardContent className="p-8">
                  <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Trust & Reliability</h3>
                  <p className="text-muted-foreground">
                    Building long-term relationships through transparent, reliable, 
                    and trustworthy service.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Meet Our Team</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The passionate individuals behind RentCar's success
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <Card key={index} className="text-center card-hover">
                  <CardContent className="p-6">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                    <p className="text-primary text-sm mb-3">{member.position}</p>
                    <p className="text-muted-foreground text-sm">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Get in Touch</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center card-hover">
                <CardContent className="p-8">
                  <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Visit Us</h3>
                  <p className="text-muted-foreground">
                    123 Business District<br />
                    Mumbai, Maharashtra 400001
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center card-hover">
                <CardContent className="p-8">
                  <Phone className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Call Us</h3>
                  <p className="text-muted-foreground">
                    +91 98765 43210<br />
                    Available 24/7
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center card-hover">
                <CardContent className="p-8">
                  <Mail className="w-8 h-8 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Email Us</h3>
                  <p className="text-muted-foreground">
                    info@rentcar.com<br />
                    support@rentcar.com
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
