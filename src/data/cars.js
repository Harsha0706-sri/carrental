import toyotaInnovaImg from '@/assets/toyota-innova.jpg';
import hyundaiCretaImg from '@/assets/hyundai-creta.jpg';
import marutiSwiftImg from '@/assets/maruti-swift.jpg';
import hondaCityImg from '@/assets/honda-city.jpg';
import kiaSeltosImg from '@/assets/kia-seltos.jpg';
import mahindraTharImg from '@/assets/mahindra-thar.jpg';
import tataNexonImg from '@/assets/tata-nexon.jpg';
import marutiBrezzaImg from '@/assets/maruti-brezza.jpg';
import hyundaiVenueImg from '@/assets/hyundai-venue.jpg';
import toyotaFortunerImg from '@/assets/toyota-fortuner.jpg';
import mahindraXuv700Img from '@/assets/mahindra-xuv700.jpg';
import marutiDzireImg from '@/assets/maruti-dzire.jpg';
import tataAltrozImg from '@/assets/tata-altroz.jpg';
import skodaRapidImg from '@/assets/skoda-rapid.jpg';
import volkswagenPoloImg from '@/assets/volkswagen-polo.jpg';
import nisanMagniteImg from '@/assets/nissan-magnite.jpg';
import renaultKwidImg from '@/assets/renault-kwid.jpg';
import marutiErtigaImg from '@/assets/maruti-ertiga.jpg';
import fordEcosportImg from '@/assets/ford-ecosport.jpg';

export const cars = [
  {
    id: '1',
    name: 'Toyota Innova Crysta',
    brand: 'Toyota',
    model: 'Innova Crysta',
    year: 2023,
    category: 'SUV',
    seats: 7,
    fuelType: 'Diesel',
    transmission: 'Manual',
    pricePerDay: 5000,
    image: toyotaInnovaImg,
    images: [toyotaInnovaImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags', 'Music System'],
    description: 'Spacious and comfortable SUV perfect for family trips and group travel.',
    available: true
  },
  {
    id: '2',
    name: 'Hyundai Creta',
    brand: 'Hyundai',
    model: 'Creta',
    year: 2023,
    category: 'SUV',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    pricePerDay: 4000,
    image: hyundaiCretaImg,
    images: [hyundaiCretaImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags', 'Touchscreen'],
    description: 'Stylish and feature-rich compact SUV with modern amenities.',
    available: true
  },
  {
    id: '3',
    name: 'Maruti Swift',
    brand: 'Maruti',
    model: 'Swift',
    year: 2023,
    category: 'Hatchback',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Manual',
    pricePerDay: 2000,
    image: marutiSwiftImg,
    images: [marutiSwiftImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Music System'],
    description: 'Economical and reliable hatchback perfect for city driving.',
    available: true
  },
  {
    id: '4',
    name: 'Honda City',
    brand: 'Honda',
    model: 'City',
    year: 2023,
    category: 'Sedan',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    pricePerDay: 3500,
    image: hondaCityImg,
    images: [hondaCityImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags', 'Sunroof'],
    description: 'Premium sedan with excellent comfort and fuel efficiency.',
    available: true
  },
  {
    id: '5',
    name: 'Kia Seltos',
    brand: 'Kia',
    model: 'Seltos',
    year: 2023,
    category: 'SUV',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    pricePerDay: 4500,
    image: kiaSeltosImg,
    images: [kiaSeltosImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags', 'Touchscreen', 'Sunroof'],
    description: 'Modern SUV with advanced technology and sporty design.',
    available: true
  },
  {
    id: '6',
    name: 'Mahindra Thar',
    brand: 'Mahindra',
    model: 'Thar',
    year: 2023,
    category: 'SUV',
    seats: 4,
    fuelType: 'Diesel',
    transmission: 'Manual',
    pricePerDay: 4800,
    image: mahindraTharImg,
    images: [mahindraTharImg],
    features: ['Air Conditioning', '4WD', 'ABS', 'Convertible Top'],
    description: 'Rugged off-road vehicle perfect for adventure trips.',
    available: true
  },
  {
    id: '7',
    name: 'Tata Nexon',
    brand: 'Tata',
    model: 'Nexon',
    year: 2023,
    category: 'SUV',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    pricePerDay: 3800,
    image: tataNexonImg,
    images: [tataNexonImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags', 'Touchscreen'],
    description: 'Compact SUV with safety features and modern design.',
    available: true
  },
  {
    id: '8',
    name: 'Maruti Brezza',
    brand: 'Maruti',
    model: 'Brezza',
    year: 2023,
    category: 'SUV',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    pricePerDay: 3200,
    image: marutiBrezzaImg,
    images: [marutiBrezzaImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags', 'Music System'],
    description: 'Reliable compact SUV with good fuel efficiency.',
    available: true
  },
  {
    id: '9',
    name: 'Hyundai Venue',
    brand: 'Hyundai',
    model: 'Venue',
    year: 2023,
    category: 'SUV',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Manual',
    pricePerDay: 3000,
    image: hyundaiVenueImg,
    images: [hyundaiVenueImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags', 'Touchscreen'],
    description: 'Compact SUV with modern features and connectivity.',
    available: true
  },
  {
    id: '10',
    name: 'Toyota Fortuner',
    brand: 'Toyota',
    model: 'Fortuner',
    year: 2023,
    category: 'SUV',
    seats: 7,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    pricePerDay: 6500,
    image: toyotaFortunerImg,
    images: [toyotaFortunerImg],
    features: ['Air Conditioning', '4WD', 'ABS', 'Airbags', 'Leather Seats', 'Sunroof'],
    description: 'Premium SUV with luxury features and powerful performance.',
    available: true
  },
  {
    id: '11',
    name: 'Mahindra XUV700',
    brand: 'Mahindra',
    model: 'XUV700',
    year: 2023,
    category: 'SUV',
    seats: 7,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    pricePerDay: 5500,
    image: mahindraXuv700Img,
    images: [mahindraXuv700Img],
    features: ['Air Conditioning', 'ABS', 'Airbags', 'Touchscreen', 'Sunroof', 'ADAS'],
    description: 'Advanced SUV with cutting-edge technology and spacious interior.',
    available: true
  },
  {
    id: '12',
    name: 'Maruti Dzire',
    brand: 'Maruti',
    model: 'Dzire',
    year: 2023,
    category: 'Sedan',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Manual',
    pricePerDay: 2500,
    image: marutiDzireImg,
    images: [marutiDzireImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags'],
    description: 'Compact sedan with excellent fuel economy and comfort.',
    available: true
  },
  {
    id: '13',
    name: 'Tata Altroz',
    brand: 'Tata',
    model: 'Altroz',
    year: 2023,
    category: 'Hatchback',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Manual',
    pricePerDay: 2800,
    image: tataAltrozImg,
    images: [tataAltrozImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags', 'Touchscreen'],
    description: 'Premium hatchback with safety and modern features.',
    available: true
  },
  {
    id: '14',
    name: 'Skoda Rapid',
    brand: 'Skoda',
    model: 'Rapid',
    year: 2023,
    category: 'Sedan',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    pricePerDay: 3800,
    image: skodaRapidImg,
    images: [skodaRapidImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags', 'Touchscreen'],
    description: 'European sedan with refined performance and build quality.',
    available: true
  },
  {
    id: '15',
    name: 'Volkswagen Polo',
    brand: 'Volkswagen',
    model: 'Polo',
    year: 2023,
    category: 'Hatchback',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Manual',
    pricePerDay: 3200,
    image: volkswagenPoloImg,
    images: [volkswagenPoloImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags'],
    description: 'Premium hatchback with German engineering and build quality.',
    available: true
  },
  {
    id: '16',
    name: 'Nissan Magnite',
    brand: 'Nissan',
    model: 'Magnite',
    year: 2023,
    category: 'SUV',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Manual',
    pricePerDay: 2800,
    image: nisanMagniteImg,
    images: [nisanMagniteImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags', 'Touchscreen'],
    description: 'Affordable compact SUV with good features and space.',
    available: true
  },
  {
    id: '17',
    name: 'Renault Kwid',
    brand: 'Renault',
    model: 'Kwid',
    year: 2023,
    category: 'Hatchback',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Manual',
    pricePerDay: 1800,
    image: renaultKwidImg,
    images: [renaultKwidImg],
    features: ['Air Conditioning', 'Power Steering', 'Music System'],
    description: 'Budget-friendly hatchback perfect for city commuting.',
    available: true
  },
  {
    id: '18',
    name: 'Maruti Ertiga',
    brand: 'Maruti',
    model: 'Ertiga',
    year: 2023,
    category: 'MPV',
    seats: 7,
    fuelType: 'Petrol',
    transmission: 'Manual',
    pricePerDay: 3500,
    image: marutiErtigaImg,
    images: [marutiErtigaImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags', 'Music System'],
    description: 'Spacious MPV ideal for family trips and group travel.',
    available: true
  },
  {
    id: '19',
    name: 'Ford EcoSport',
    brand: 'Ford',
    model: 'EcoSport',
    year: 2023,
    category: 'SUV',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    pricePerDay: 3600,
    image: fordEcosportImg,
    images: [fordEcosportImg],
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags', 'Touchscreen'],
    description: 'Compact SUV with sporty design and good performance.',
    available: false
  }
];

export const featuredCars = cars.slice(0, 4);

export const carCategories = ['All', 'Hatchback', 'Sedan', 'SUV', 'MPV'];

export const carBrands = ['All', 'Toyota', 'Hyundai', 'Maruti', 'Honda', 'Kia', 'Mahindra', 'Tata', 'Skoda', 'Volkswagen', 'Nissan', 'Renault', 'Ford'];

export const formatPrice = (price) => {
  return `₹${price.toLocaleString('en-IN')}/day`;
};