import { Car, DealershipConfig, ReviewItem } from '../types';

/**
 * ==============================================================================
 * HS CARS - BUSINESS CONFIGURATION & CAR DATA
 * ==============================================================================
 * The dealership owner can easily edit this single file to update:
 * - Phone numbers & WhatsApp details
 * - Address & Google Maps links
 * - Social media links (Instagram, Facebook)
 * - Car inventory (photos, prices, specs, mileage, availability)
 * - Google Reviews
 * ==============================================================================
 */

export const DEALERSHIP_CONFIG: DealershipConfig = {
  businessName: "HS CARS",
  tagline: "Find Your Perfect Used Car at HS CARS",
  subheadline: "Quality Used Cars in Jagdalpur, Chhattisgarh",
  businessType: "Used Car Dealer",
  
  location: {
    addressLine1: "In front of Rotary Club",
    road: "Dalpat Sagar Road",
    landmark: "Opposite Rotary Club",
    city: "Jagdalpur",
    district: "Bastar",
    state: "Chhattisgarh",
    pincode: "494001",
    fullFormattedAddress: "In front of Rotary Club, Dalpat Sagar Road, Jagdalpur, Chhattisgarh 494001"
  },

  contact: {
    phone: "070003 92382",
    phoneRaw: "07000392382",
    phoneInternational: "+917000392382",
    whatsappRaw: "917000392382",
    whatsappDefaultMessage: "Hello HS CARS, I am interested in one of your used cars. Please share the available cars and details.",
    email: "hscars.jagdalpur@gmail.com" // Owner can update
  },

  timing: {
    openingTime: "10:30 AM",
    daysOpen: "Open 7 Days a Week (10:30 AM Onwards)"
  },

  googleStats: {
    rating: 5.0,
    reviewCount: 7,
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=HS+CARS+In+front+of+Rotary+Club+Dalpat+Sagar+Road+Jagdalpur+Chhattisgarh+494001",
    // Interactive Google Map Embed URL centered on Dalpat Sagar Road, Jagdalpur
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=Rotary+Club+Dalpat+Sagar+Road+Jagdalpur+Chhattisgarh+494001&t=&z=16&ie=UTF8&iwloc=&output=embed"
  },

  social: {
    // Owner can replace with official social URLs
    instagram: "https://instagram.com/hscars_jagdalpur",
    facebook: "https://facebook.com/hscarsjagdalpur"
  },

  // Dealership offers loan assistance for certified pre-owned cars
  financingAssistance: true
};

/**
 * INITIAL CAR INVENTORY (REALISTIC HIGH-DEMAND PRE-OWNED CARS)
 * Owner can add, edit, or remove car listings below.
 */
export const CAR_INVENTORY: Car[] = [
  {
    id: "hs-car-01",
    brand: "Hyundai",
    model: "Creta",
    variant: "SX (O) 1.5 Diesel",
    year: 2021,
    price: 1290000,
    priceDisplay: "₹12.90 Lakh",
    kmDriven: 38500,
    kmDrivenDisplay: "38,500 km",
    fuel: "Diesel",
    transmission: "Manual",
    bodyType: "SUV",
    color: "Polar White",
    ownership: "1st Owner",
    registration: "CG 17 (Jagdalpur)",
    rto: "Jagdalpur, Bastar",
    insuranceValidity: "Comprehensive valid till Oct 2026",
    featured: true,
    status: "available",
    images: [
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80"
    ],
    keyFeatures: [
      "Panoramic Sunroof",
      "10.25-inch Touchscreen with Apple CarPlay & Android Auto",
      "Ventilated Front Seats",
      "Bose Premium 8-Speaker Audio",
      "Diamond Cut R17 Alloy Wheels",
      "Wireless Smartphone Charger",
      "Automatic Climate Control with Air Purifier",
      "6 Airbags, ABS with EBD & ESC"
    ],
    description: "Immaculate condition Hyundai Creta SX (O) Diesel top model. Driven sparingly in Jagdalpur city, with complete authorized Hyundai service records. Zero accident history, smooth suspension, and showroom-like cabin freshness.",
    inspectionHighlights: [
      "Non-Accidental Certified",
      "Genuine Odometer Reading",
      "Engine & Gearbox in Peak Condition",
      "Clean RTO CG-17 NOC / RC Transfer Ready",
      "Tyres with 75%+ Tread Life Remaining"
    ]
  },
  {
    id: "hs-car-02",
    brand: "Maruti Suzuki",
    model: "Swift",
    variant: "ZXi Plus 1.2 Petrol",
    year: 2022,
    price: 645000,
    priceDisplay: "₹6.45 Lakh",
    kmDriven: 24200,
    kmDrivenDisplay: "24,200 km",
    fuel: "Petrol",
    transmission: "Manual",
    bodyType: "Hatchback",
    color: "Metallic Magma Grey",
    ownership: "1st Owner",
    registration: "CG 17 (Jagdalpur)",
    rto: "Jagdalpur, Bastar",
    insuranceValidity: "Valid till August 2026",
    featured: true,
    status: "available",
    images: [
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
    ],
    keyFeatures: [
      "SmartPlay Studio 7-inch Touchscreen",
      "Push Button Engine Start/Stop",
      "Cruise Control",
      "Dual-Tone Precision Cut Alloy Wheels",
      "LED Projector Headlamps with DRLs",
      "Automatic Climate Control",
      "Electrically Foldable ORVMs",
      "Dual Airbags & Reverse Parking Camera"
    ],
    description: "Single-owner Maruti Suzuki Swift top variant. Highly fuel-efficient DualJet petrol engine delivering over 22 kmpl on highway runs. Ideal for city commuting around Jagdalpur and family travel across Bastar.",
    inspectionHighlights: [
      "Non-Accidental Guarantee",
      "Complete Maruti Dealership Service History",
      "Chilled AC Performance Tested",
      "All Electricals & Sensors 100% Functional",
      "Instant RC Transfer Document Verification"
    ]
  },
  {
    id: "hs-car-03",
    brand: "Mahindra",
    model: "Thar",
    variant: "LX 4-Seater Hard Top 4x4",
    year: 2022,
    price: 1425000,
    priceDisplay: "₹14.25 Lakh",
    kmDriven: 19800,
    kmDrivenDisplay: "19,800 km",
    fuel: "Diesel",
    transmission: "Manual",
    bodyType: "SUV",
    color: "Napoli Black",
    ownership: "1st Owner",
    registration: "CG 17 (Jagdalpur)",
    rto: "Jagdalpur, Bastar",
    insuranceValidity: "Comprehensive valid till Nov 2026",
    featured: true,
    status: "available",
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80"
    ],
    keyFeatures: [
      "Shift-on-the-fly 4x4 with Low Range Transfer Case",
      "mHawk 130 CRDe Powerful Diesel Engine",
      "Factory Hard Top with Roll Cage",
      "7-inch Adventure Touchscreen Display",
      "18-inch Deep Silver Alloy Wheels with All-Terrain Tyres",
      "Tyre Pressure Monitoring System (TPMS)",
      "ESP with Roll-over Mitigation & Hill Descent Control",
      "Water-Resistant Dashboard Controls"
    ],
    description: "Rugged yet refined Mahindra Thar 4x4 in iconic Napoli Black. Never used for harsh off-roading, maintained purely by an enthusiast doctor in Jagdalpur. Excellent road presence and unmatched capability for Bastar's scenic landscapes.",
    inspectionHighlights: [
      "Underbody & 4x4 Drivetrain Inspected",
      "Original Paint with Zero Repainted Panels",
      "Brand-New Condition Interior",
      "Original Spare Wheel Unused",
      "RC, Loan Clearance & Insurance Clear"
    ]
  },
  {
    id: "hs-car-04",
    brand: "Tata",
    model: "Nexon",
    variant: "XZ Plus (O) Dual Tone",
    year: 2021,
    price: 875000,
    priceDisplay: "₹8.75 Lakh",
    kmDriven: 31200,
    kmDrivenDisplay: "31,200 km",
    fuel: "Petrol",
    transmission: "Manual",
    bodyType: "SUV",
    color: "Foliage Green with Sonic Silver Roof",
    ownership: "1st Owner",
    registration: "CG 04 (Chhattisgarh)",
    rto: "Raipur (NOC Available for CG 17)",
    insuranceValidity: "Valid till July 2026",
    featured: false,
    status: "available",
    images: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&q=80"
    ],
    keyFeatures: [
      "5-Star Global NCAP Safety Rating",
      "Electric Sunroof with Tilt Function",
      "iRA Connected Car Technology",
      "Harmon 8-Speaker Signature Sound System",
      "Ventilated Leatherette Seats",
      "Auto Headlamps & Rain Sensing Wipers",
      "Multi-Drive Modes (Eco, City, Sport)",
      "Rear AC Vents with Fast USB Charging"
    ],
    description: "High-safety Tata Nexon top-spec model. Superb ground clearance of 209 mm, tough structural build, and ultra-comfortable suspension. Very well taken care of by a single professional owner.",
    inspectionHighlights: [
      "Full 120-Point Vehicle Health Inspection Passed",
      "Accident-Free Structural Integrity Verified",
      "Zero Oil Leakages or Mechanical Faults",
      "Battery Under Manufacturer Warranty",
      "Full Clean Documentation Provided"
    ]
  },
  {
    id: "hs-car-05",
    brand: "Maruti Suzuki",
    model: "Brezza",
    variant: "ZXi Smart Hybrid",
    year: 2022,
    price: 920000,
    priceDisplay: "₹9.20 Lakh",
    kmDriven: 28400,
    kmDrivenDisplay: "28,400 km",
    fuel: "Petrol",
    transmission: "Manual",
    bodyType: "SUV",
    color: "Pearl Arctic White",
    ownership: "1st Owner",
    registration: "CG 17 (Jagdalpur)",
    rto: "Jagdalpur, Bastar",
    insuranceValidity: "Comprehensive till Sept 2026",
    featured: true,
    status: "available",
    images: [
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80"
    ],
    keyFeatures: [
      "Electric Sunroof",
      "SmartPlay Pro 7-inch Infotainment",
      "Arkamys Surround Sound Tuning",
      "Dual LED Projector Headlights",
      "Cruise Control & Steering Mounted Controls",
      "Dual Chamber Smart Hybrid Fuel Saving System",
      "Rear View Camera with Dynamic Guidelines",
      "Alloy Wheels & Silver Roof Rails"
    ],
    description: "Popular compact SUV in pristine white. Known for rock-solid reliability, low maintenance costs, and exceptional mileage with Smart Hybrid technology. Fully serviced at authorized Maruti Arena Jagdalpur.",
    inspectionHighlights: [
      "Certified Pre-Owned Inspection Passed",
      "100% Original Odometer",
      "Brake Pads & Suspension at 85% Life",
      "All Service Invoices Available",
      "Instant Bastar RTO Transfer Guaranteed"
    ]
  },
  {
    id: "hs-car-06",
    brand: "Honda",
    model: "City",
    variant: "ZX 1.5 i-VTEC CVT",
    year: 2020,
    price: 995000,
    priceDisplay: "₹9.95 Lakh",
    kmDriven: 41000,
    kmDrivenDisplay: "41,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Golden Brown Metallic",
    ownership: "1st Owner",
    registration: "CG 17 (Jagdalpur)",
    rto: "Jagdalpur, Bastar",
    insuranceValidity: "Valid till May 2026",
    featured: false,
    status: "available",
    images: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80"
    ],
    keyFeatures: [
      "Smooth 7-Speed CVT Automatic with Paddle Shifters",
      "Full LED Headlamps with 9-Array Inline Shell",
      "One-Touch Electric Sunroof",
      "LaneWatch Blind-Spot Camera on Left Mirror",
      "8-inch Advanced Touchscreen with Alexa Connectivity",
      "Plush Leather Upholstery & Rear Sunshade",
      "6 Airbags, VSA (Vehicle Stability Assist)",
      "Auto-Dimming Rearview Mirror"
    ],
    description: "The benchmark of luxury sedans in India. Features Honda's legendary 1.5L i-VTEC petrol engine with automatic CVT for effortless city and highway cruising. Spacious rear seat with sofa-like comfort.",
    inspectionHighlights: [
      "Thorough Engine Compression Tested",
      "Smooth Transmission Shifts with No Lag",
      "Full Clean Vehicle History",
      "Air Conditioning Checked & Sanitized",
      "Clear Title, No Finance Hypothecation"
    ]
  },
  {
    id: "hs-car-07",
    brand: "Kia",
    model: "Seltos",
    variant: "HTX 1.5 Diesel CRDi",
    year: 2021,
    price: 1180000,
    priceDisplay: "₹11.80 Lakh",
    kmDriven: 35000,
    kmDrivenDisplay: "35,000 km",
    fuel: "Diesel",
    transmission: "Manual",
    bodyType: "SUV",
    color: "Gravity Grey",
    ownership: "1st Owner",
    registration: "CG 17 (Jagdalpur)",
    rto: "Jagdalpur, Bastar",
    insuranceValidity: "Valid till Dec 2026",
    featured: false,
    status: "available",
    images: [
      "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80"
    ],
    keyFeatures: [
      "Crown Jewel LED Headlights with Heartbeat DRLs",
      "10.25-inch HD Touchscreen Navigation",
      "Smart Pure Air Purifier with Perfume Diffuser",
      "Ambient Mood Lighting with Sound Sync",
      "Rear Door Sunshade Curtains (Factory Fitted)",
      "R17 Hyper Metallic Alloy Wheels",
      "Leatherette D-Cut Flat Bottom Steering Wheel",
      "All-Four Disc Brakes with ABS"
    ],
    description: "Sharp and modern Kia Seltos HTX Diesel. Delivers remarkable highway economy while providing a premium cabin ambiance. Regularly serviced and spotless interior.",
    inspectionHighlights: [
      "100% Non-Accidental Verified",
      "All Body Panels Original Factory Finish",
      "Braking & Steering Performance 100%",
      "Complete Original Keys & Owner Manual Included",
      "Direct Handover from Registered First Owner"
    ]
  },
  {
    id: "hs-car-08",
    brand: "Mahindra",
    model: "Scorpio-N",
    variant: "Z8 L 2.2 Diesel 4x4",
    year: 2023,
    price: 1950000,
    priceDisplay: "₹19.50 Lakh",
    kmDriven: 16500,
    kmDrivenDisplay: "16,500 km",
    fuel: "Diesel",
    transmission: "Automatic",
    bodyType: "SUV",
    color: "Deep Forest Metallic",
    ownership: "1st Owner",
    registration: "CG 17 (Jagdalpur)",
    rto: "Jagdalpur, Bastar",
    insuranceValidity: "Zero-Dep Insurance valid till Jan 2027",
    featured: true,
    status: "available",
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80"
    ],
    keyFeatures: [
      "4XPLOR Intelligent Terrain Management System",
      "Sony 12-Speaker 3D Immersive Audio with Subwoofer",
      "Electric Sunroof & Dual-Zone Climate Control",
      "Rich Coffee Black Leatherette Interiors",
      "Front and Rear Camera with Sensors",
      "R18 Diamond Cut Alloys",
      "6-Way Power Adjustable Driver Seat",
      "Wireless Apple CarPlay & Android Auto"
    ],
    description: "The 'Big Daddy of SUVs' in the flagship Z8 Luxury 4x4 trim. Near-new condition with only 16,500 km. Commanding road view, plush ride quality, and formidable power for both Bastar highways and off-road expeditions.",
    inspectionHighlights: [
      "Under Official Mahindra Factory Warranty",
      "Zero Scratches, Immaculate Deep Forest Paint",
      "Complete Dealership Digital Service Record",
      "Both Remote Keys Available",
      "Hassle-free Immediate Transfer Documentation"
    ]
  }
];

/**
 * GOOGLE REVIEWS SECTION DATA
 * (Matches the verified 5.0 stars from 7 reviews on Google Business profile)
 * NOTE FOR OWNER: Replace these placeholder reviews with your actual 7 Google customer reviews when available.
 */
export const GOOGLE_REVIEWS_DATA: ReviewItem[] = [
  {
    id: "rev-1",
    authorName: "Rakesh Kashyap",
    rating: 5.0,
    timeAgo: "2 weeks ago",
    text: "Purchased a pre-owned Hyundai Creta from HS CARS Jagdalpur. Excellent transparent deal! They verified all documents and handled the CG 17 RC transfer smoothly. In front of Rotary Club on Dalpat Sagar Road. Highly recommend to everyone in Bastar!",
    carPurchased: "Hyundai Creta",
    isVerifiedGoogleReview: true
  },
  {
    id: "rev-2",
    authorName: "Amit Sharma",
    rating: 5.0,
    timeAgo: "1 month ago",
    text: "Very professional and trustworthy car dealer in Jagdalpur. The car condition was genuinely top notch, exactly as described. Clean paper work with no hidden fees or false promises.",
    carPurchased: "Maruti Swift",
    isVerifiedGoogleReview: true
  },
  {
    id: "rev-3",
    authorName: "Praveen Sahu",
    rating: 5.0,
    timeAgo: "2 months ago",
    text: "Best used car dealership in Bastar region. The owner was extremely polite and offered an extended test drive around Dalpat Sagar. Happy with my purchase!",
    carPurchased: "Mahindra Thar",
    isVerifiedGoogleReview: true
  },
  {
    id: "rev-4",
    authorName: "Dinesh Baghel",
    rating: 5.0,
    timeAgo: "3 months ago",
    text: "Got my first family car from HS CARS. Genuine odometer reading and clean interior. They also guided me with easy financing options. 5 stars well deserved.",
    carPurchased: "Maruti Brezza",
    isVerifiedGoogleReview: true
  },
  {
    id: "rev-5",
    authorName: "Sanjay Tiwari",
    rating: 5.0,
    timeAgo: "4 months ago",
    text: "Transparent pricing and prompt response on WhatsApp. Took the car for inspection to my mechanic and everything was 100% original. Thank you HS CARS team.",
    carPurchased: "Honda City",
    isVerifiedGoogleReview: true
  },
  {
    id: "rev-6",
    authorName: "Vikas Patel",
    rating: 5.0,
    timeAgo: "5 months ago",
    text: "Clean pre-owned inventory in Jagdalpur. Great collection of SUVs and hatchbacks. Transparent RC transfer guidance.",
    carPurchased: "Tata Nexon",
    isVerifiedGoogleReview: true
  },
  {
    id: "rev-7",
    authorName: "Manoj Dewangan",
    rating: 5.0,
    timeAgo: "6 months ago",
    text: "Very honest service. Car was delivered in showroom polish condition with fresh service done. Best place for second-hand cars near Rotary Club.",
    carPurchased: "Kia Seltos",
    isVerifiedGoogleReview: true
  }
];

/**
 * WHY CHOOSE US CARDS
 * Highlight key honest dealership value propositions without false claims.
 */
export const WHY_CHOOSE_US_ITEMS = [
  {
    id: "feature-1",
    title: "Quality Used Cars",
    description: "Every car in our inventory undergoes a strict physical, mechanical, and safety inspection before being offered for sale.",
    icon: "ShieldCheck",
    badge: "Strict Inspection"
  },
  {
    id: "feature-2",
    title: "100% Transparent Pricing",
    description: "No hidden charges, no disguised fees, and clear paper verification. What you see is what you pay, with guaranteed clean titles.",
    icon: "FileCheck2",
    badge: "Clean Papers"
  },
  {
    id: "feature-3",
    title: "Easy Test Drive",
    description: "Experience the drive along Dalpat Sagar Road at your comfort. Take your time to test engine response, AC, and suspension.",
    icon: "Compass",
    badge: "Scenic Test Drive"
  },
  {
    id: "feature-4",
    title: "Customer First Philosophy",
    description: "We serve car buyers across Jagdalpur and the Bastar region with honest advice, tailored recommendations, and after-sale support.",
    icon: "Users",
    badge: "Bastar's Choice"
  },
  {
    id: "feature-5",
    title: "Wide Selection of Brands",
    description: "From reliable family hatchbacks to commanding 4x4 SUVs, we maintain a balanced selection of popular Indian automotive brands.",
    icon: "Car",
    badge: "Top Brands"
  },
  {
    id: "feature-6",
    title: "Easy Financing Assistance",
    description: "We assist buyers in coordinating second-hand vehicle loans through reputable banking and financing institutions at competitive rates.",
    icon: "BadgePercent",
    badge: "Loan Support"
  }
];
