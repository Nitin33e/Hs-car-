export type FuelType = 'Petrol' | 'Diesel' | 'CNG' | 'Electric' | 'Hybrid';
export type TransmissionType = 'Manual' | 'Automatic';
export type BodyType = 'SUV' | 'Sedan' | 'Hatchback' | 'MUV';
export type CarStatus = 'available' | 'reserved' | 'sold';

export interface Car {
  id: string;
  brand: string;
  model: string;
  variant: string;
  year: number;
  price: number; // in INR (e.g. 850000)
  priceDisplay: string; // e.g. "₹8.50 Lakh"
  kmDriven: number;
  kmDrivenDisplay: string; // e.g. "34,000 km"
  fuel: FuelType;
  transmission: TransmissionType;
  bodyType: BodyType;
  color: string;
  ownership: string; // e.g. "1st Owner", "2nd Owner"
  registration: string; // e.g. "CG 17 (Jagdalpur)"
  insuranceValidity: string; // e.g. "Valid until Dec 2025"
  rto: string; // e.g. "Jagdalpur, Bastar"
  featured?: boolean;
  status: CarStatus;
  images: string[];
  keyFeatures: string[];
  description: string;
  inspectionHighlights: string[];
}

export interface ReviewItem {
  id: string;
  authorName: string;
  rating: number;
  timeAgo: string;
  text: string;
  carPurchased?: string;
  isVerifiedGoogleReview: boolean;
}

export interface DealershipConfig {
  businessName: string;
  tagline: string;
  subheadline: string;
  businessType: string;
  location: {
    addressLine1: string;
    landmark: string;
    road: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    fullFormattedAddress: string;
  };
  contact: {
    phone: string; // "070003 92382"
    phoneRaw: string; // "07000392382"
    phoneInternational: string; // "+917000392382"
    whatsappRaw: string; // "917000392382"
    whatsappDefaultMessage: string;
    email: string;
  };
  timing: {
    openingTime: string; // "10:30 AM"
    daysOpen: string; // "Monday to Sunday"
  };
  googleStats: {
    rating: number; // 5.0
    reviewCount: number; // 7
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
  };
  social: {
    instagram: string;
    facebook: string;
  };
  financingAssistance: boolean;
}

export interface FilterState {
  search: string;
  brand: string;
  fuel: string;
  transmission: string;
  maxPrice: number;
  yearMin: number;
  bodyType: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'year-desc' | 'km-asc';
}

export interface LeadFormData {
  name: string;
  phone: string;
  carId: string;
  preferredContact: 'whatsapp' | 'call';
  message: string;
}
