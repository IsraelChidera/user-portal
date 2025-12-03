// Mock property data for the application
export const properties = [
  {
    id: "prop-1",
    title: "Luxury Apartment in Downtown",
    description: "Experience urban living at its finest in this modern luxury apartment located in the heart of downtown. This spacious unit features high ceilings, floor-to-ceiling windows, and premium finishes throughout.",
    price: 2500,
    type: "apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 1200, // sq ft
    featured: true,
    nearby: true,
    available: true,
    amenities: [
      "Fitness Center",
      "Rooftop Pool",
      "24/7 Concierge",
      "Pet Friendly",
      "In-unit Laundry",
      "Central Air",
      "Hardwood Floors"
    ],
    features: [
      "2 Bed",
      "2 Bath",
      "1200 sq ft",
      "Balcony",
      "Parking"
    ],
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
    ],
    location: {
      address: "123 Main Street",
      city: "New York",
      state: "NY",
      zip: "10001",
      coordinates: {
        lat: 40.7128,
        lng: -74.0060
      }
    },
    owner: {
      id: "user-2",
      name: "Blue Tower Properties",
      phone: "212-555-1234",
      email: "leasing@bluetower.com"
    },
    rating: 4.8,
    reviews: 24,
    createdAt: "2023-09-15T14:30:00Z",
    updatedAt: "2023-10-01T09:15:00Z"
  },
  {
    id: "prop-2",
    title: "Modern Townhouse in Queens",
    description: "Beautiful townhouse in a quiet residential neighborhood. Recently renovated with modern finishes, this home offers the perfect blend of comfort and style.",
    price: 3200,
    type: "townhouse",
    bedrooms: 3,
    bathrooms: 2.5,
    area: 1800, // sq ft
    featured: true,
    nearby: false,
    available: true,
    amenities: [
      "Private Backyard",
      "Garage Parking",
      "Basement Storage",
      "Central Heating",
      "Central Air",
      "Washer/Dryer",
      "Dishwasher"
    ],
    features: [
      "3 Bed",
      "2.5 Bath",
      "1800 sq ft",
      "Backyard",
      "Garage"
    ],
    images: [
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1560185008-a33f5c7b1844?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
    ],
    location: {
      address: "45-67 Astoria Blvd",
      city: "Queens",
      state: "NY",
      zip: "11103",
      coordinates: {
        lat: 40.7614,
        lng: -73.9242
      }
    },
    owner: {
      id: "user-3",
      name: "Metropolitan Realty",
      phone: "718-555-6789",
      email: "info@metrealty.com"
    },
    rating: 4.6,
    reviews: 18,
    createdAt: "2023-08-20T10:45:00Z",
    updatedAt: "2023-09-25T16:20:00Z"
  },
  {
    id: "prop-3",
    title: "Cozy Studio in Brooklyn",
    description: "Charming studio apartment in a trendy Brooklyn neighborhood. Perfect for young professionals or students looking for a convenient and affordable place to call home.",
    price: 1800,
    type: "apartment",
    bedrooms: 0,
    bathrooms: 1,
    area: 550, // sq ft
    featured: false,
    nearby: true,
    available: true,
    amenities: [
      "Laundry in Building",
      "Bike Storage",
      "High-Speed Internet",
      "Hardwood Floors",
      "Stainless Steel Appliances",
      "Dishwasher"
    ],
    features: [
      "Studio",
      "1 Bath",
      "550 sq ft",
      "Renovated"
    ],
    images: [
      "https://images.unsplash.com/photo-1560448075-bb485b067938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1560185008-cde6e1238d16?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
    ],
    location: {
      address: "789 Bedford Ave",
      city: "Brooklyn",
      state: "NY",
      zip: "11211",
      coordinates: {
        lat: 40.7193,
        lng: -73.9554
      }
    },
    owner: {
      id: "user-4",
      name: "Urban Living Properties",
      phone: "347-555-9876",
      email: "rentals@urbanliving.com"
    },
    rating: 4.3,
    reviews: 12,
    createdAt: "2023-09-05T08:15:00Z",
    updatedAt: "2023-09-30T11:45:00Z"
  },
  {
    id: "prop-4",
    title: "Spacious Family Home in New Jersey",
    description: "Beautiful single-family home in a family-friendly neighborhood with excellent schools. This spacious property features a large backyard, finished basement, and modern updates throughout.",
    price: 4200,
    type: "house",
    bedrooms: 4,
    bathrooms: 3,
    area: 2500, // sq ft
    featured: true,
    nearby: false,
    available: true,
    amenities: [
      "Finished Basement",
      "Two-Car Garage",
      "Large Backyard",
      "Deck/Patio",
      "Central Air",
      "Central Heating",
      "Fireplace",
      "Washer/Dryer"
    ],
    features: [
      "4 Bed",
      "3 Bath",
      "2500 sq ft",
      "Backyard",
      "Garage"
    ],
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
    ],
    location: {
      address: "123 Oak Street",
      city: "Montclair",
      state: "NJ",
      zip: "07042",
      coordinates: {
        lat: 40.8259,
        lng: -74.2090
      }
    },
    owner: {
      id: "user-5",
      name: "Garden State Properties",
      phone: "973-555-4321",
      email: "info@gardenstateprops.com"
    },
    rating: 4.9,
    reviews: 31,
    createdAt: "2023-07-10T09:30:00Z",
    updatedAt: "2023-09-15T14:20:00Z"
  },
  {
    id: "prop-5",
    title: "Luxury Condo with River Views",
    description: "Stunning luxury condo with breathtaking views of the Hudson River. This high-end unit features premium finishes, floor-to-ceiling windows, and access to world-class building amenities.",
    price: 5500,
    type: "condo",
    bedrooms: 3,
    bathrooms: 3.5,
    area: 2200, // sq ft
    featured: true,
    nearby: true,
    available: true,
    amenities: [
      "24/7 Doorman",
      "Concierge Service",
      "Indoor Pool",
      "Fitness Center",
      "Residents' Lounge",
      "Rooftop Terrace",
      "Private Parking",
      "Pet Friendly",
      "In-unit Laundry"
    ],
    features: [
      "3 Bed",
      "3.5 Bath",
      "2200 sq ft",
      "River Views",
      "Balcony"
    ],
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1560185008-cde6e1238d16?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
    ],
    location: {
      address: "100 Riverside Blvd",
      city: "New York",
      state: "NY",
      zip: "10069",
      coordinates: {
        lat: 40.7769,
        lng: -73.9896
      }
    },
    owner: {
      id: "user-6",
      name: "Luxury Living NYC",
      phone: "212-555-7890",
      email: "sales@luxurylivingnyc.com"
    },
    rating: 4.9,
    reviews: 42,
    createdAt: "2023-08-01T11:00:00Z",
    updatedAt: "2023-10-05T13:30:00Z"
  },
  {
    id: "prop-6",
    title: "Renovated Brownstone in Park Slope",
    description: "Classic Brooklyn brownstone completely renovated with modern amenities while preserving historic charm. Located in the heart of Park Slope, steps from Prospect Park.",
    price: 6000,
    type: "townhouse",
    bedrooms: 4,
    bathrooms: 3,
    area: 3000, // sq ft
    featured: false,
    nearby: true,
    available: true,
    amenities: [
      "Private Garden",
      "Original Hardwood Floors",
      "Decorative Fireplaces",
      "High Ceilings",
      "Modern Kitchen",
      "Central Air",
      "Washer/Dryer",
      "Basement Storage"
    ],
    features: [
      "4 Bed",
      "3 Bath",
      "3000 sq ft",
      "Garden",
      "Historic"
    ],
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
    ],
    location: {
      address: "456 7th Street",
      city: "Brooklyn",
      state: "NY",
      zip: "11215",
      coordinates: {
        lat: 40.6681,
        lng: -73.9806
      }
    },
    owner: {
      id: "user-7",
      name: "Historic Homes NYC",
      phone: "718-555-2345",
      email: "info@historichomesnyc.com"
    },
    rating: 4.7,
    reviews: 29,
    createdAt: "2023-07-25T13:45:00Z",
    updatedAt: "2023-09-20T10:15:00Z"
  }
];