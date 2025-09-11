import marutiSwiftImg from '@/assets/maruti-swift.jpg';
import hyundaiCretaImg from '@/assets/hyundai-creta.jpg';
import tataNexonImg from '@/assets/tata-nexon.jpg';
import mahindraTharImg from '@/assets/mahindra-thar.jpg';
import toyotaInnovaImg from '@/assets/toyota-innova.jpg';

export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  category: 'SUV' | 'Sedan' | 'Hatchback' | 'MPV';
  seats: number;
  fuelType: 'Petrol' | 'Diesel' | 'CNG' | 'Electric';
  transmission: 'Manual' | 'Automatic';
  pricePerDay: number;
  image: string;
  images: string[];
  features: string[];
  description: string;
  available: boolean;
}

export const cars: Car[] = [
  {
    id: '1',
    name: 'Maruti Suzuki Swift',
    brand: 'Maruti Suzuki',
    model: 'Swift',
    year: 2023,
    category: 'Hatchback',
    seats: 5,
    fuelType: 'Petrol',
    transmission: 'Manual',
    pricePerDay: 2500,
    image: marutiSwiftImg,
    images: [marutiSwiftImg],
    features: ['Air Conditioning', 'Power Steering', 'Central Locking', 'Music System'],
    description: 'Perfect for city driving with excellent fuel efficiency and comfortable seating.',
    available: true,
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
    pricePerDay: 4500,
    image: hyundaiCretaImg,
    images: [hyundaiCretaImg],
    features: ['Sunroof', 'Touchscreen Infotainment', 'Reverse Camera', 'Cruise Control'],
    description: 'Premium SUV with advanced features and spacious interior for comfortable journeys.',
    available: true,
  },
  {
    id: '3',
    name: 'Tata Nexon',
    brand: 'Tata',
    model: 'Nexon',
    year: 2023,
    category: 'SUV',
    seats: 5,
    fuelType: 'Diesel',
    transmission: 'Manual',
    pricePerDay: 3800,
    image: tataNexonImg,
    images: [tataNexonImg],
    features: ['5-Star Safety Rating', 'Harman Sound System', 'Digital Cluster', 'Connected Car Tech'],
    description: 'India\'s safest compact SUV with premium features and excellent build quality.',
    available: true,
  },
  {
    id: '4',
    name: 'Mahindra Thar',
    brand: 'Mahindra',
    model: 'Thar',
    year: 2023,
    category: 'SUV',
    seats: 4,
    fuelType: 'Diesel',
    transmission: 'Manual',
    pricePerDay: 5500,
    image: mahindraTharImg,
    images: [mahindraTharImg],
    features: ['4x4 Drive', 'Convertible Roof', 'Off-road Capability', 'Adventure Ready'],
    description: 'Ultimate off-road adventure vehicle perfect for exploring rugged terrains.',
    available: true,
  },
  {
    id: '5',
    name: 'Toyota Innova Crysta',
    brand: 'Toyota',
    model: 'Innova Crysta',
    year: 2023,
    category: 'MPV',
    seats: 8,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    pricePerDay: 6500,
    image: toyotaInnovaImg,
    images: [toyotaInnovaImg],
    features: ['8-Seater', 'Premium Interior', 'Excellent Legroom', 'Reliable Performance'],
    description: 'Premium MPV ideal for family trips and group travels with unmatched comfort.',
    available: true,
  },
];

export const featuredCars = cars.slice(0, 4);

export const carCategories = ['All', 'SUV', 'Sedan', 'Hatchback', 'MPV'];
export const carBrands = ['All', 'Maruti Suzuki', 'Hyundai', 'Tata', 'Mahindra', 'Toyota'];

export const formatPrice = (price: number): string => {
  return `₹${price.toLocaleString('en-IN')}/day`;
};