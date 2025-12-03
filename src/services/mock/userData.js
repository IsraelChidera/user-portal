// Mock user data for the application
export const users = [
  {
    id: "user-1",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    password: "password123", // In a real app, this would be hashed
    phone: "212-555-1234",
    role: "tenant",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    verified: true,
    preferences: {
      propertyTypes: ["apartment", "condo"],
      minBedrooms: 1,
      maxPrice: 3000,
      locations: ["New York, NY", "Brooklyn, NY"]
    },
    savedProperties: ["prop-1", "prop-3", "prop-5"],
    applications: [
      {
        propertyId: "prop-1",
        status: "pending",
        appliedAt: "2023-09-20T14:30:00Z"
      }
    ],
    notifications: [
      {
        id: "notif-1",
        type: "property_match",
        message: "New property matching your preferences is available!",
        read: false,
        createdAt: "2023-10-05T09:15:00Z"
      },
      {
        id: "notif-2",
        type: "application_update",
        message: "Your application for Luxury Apartment in Downtown is under review.",
        read: true,
        createdAt: "2023-09-21T10:30:00Z"
      }
    ],
    createdAt: "2023-08-15T11:30:00Z",
    updatedAt: "2023-10-05T09:15:00Z"
  },
  {
    id: "user-2",
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@example.com",
    password: "password123",
    phone: "917-555-5678",
    role: "tenant",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    verified: true,
    preferences: {
      propertyTypes: ["house", "townhouse"],
      minBedrooms: 2,
      maxPrice: 4500,
      locations: ["Queens, NY", "Long Island, NY"]
    },
    savedProperties: ["prop-2", "prop-4"],
    applications: [],
    notifications: [
      {
        id: "notif-3",
        type: "property_match",
        message: "3 new properties match your search criteria!",
        read: false,
        createdAt: "2023-10-04T16:45:00Z"
      }
    ],
    createdAt: "2023-09-01T09:45:00Z",
    updatedAt: "2023-10-04T16:45:00Z"
  },
  {
    id: "user-3",
    firstName: "Michael",
    lastName: "Johnson",
    email: "michael@bluetower.com",
    password: "password123",
    phone: "212-555-9876",
    role: "company",
    companyName: "Blue Tower Properties",
    companyLogo: "https://logo.clearbit.com/bluetower.com",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    verified: true,
    subscription: {
      plan: "premium",
      startDate: "2023-01-15T00:00:00Z",
      endDate: "2024-01-15T00:00:00Z",
      status: "active"
    },
    properties: ["prop-1", "prop-5"],
    applications: [
      {
        propertyId: "prop-1",
        applicantId: "user-1",
        status: "pending",
        receivedAt: "2023-09-20T14:30:00Z"
      },
      {
        propertyId: "prop-5",
        applicantId: "user-4",
        status: "approved",
        receivedAt: "2023-09-15T11:20:00Z"
      }
    ],
    notifications: [
      {
        id: "notif-4",
        type: "new_application",
        message: "New application received for Luxury Apartment in Downtown",
        read: false,
        createdAt: "2023-09-20T14:35:00Z"
      }
    ],
    createdAt: "2022-12-10T10:15:00Z",
    updatedAt: "2023-10-01T08:30:00Z"
  },
  {
    id: "user-4",
    firstName: "Sarah",
    lastName: "Williams",
    email: "sarah@example.com",
    password: "password123",
    phone: "347-555-4321",
    role: "tenant",
    avatar: "https://randomuser.me/api/portraits/women/4.jpg",
    verified: true,
    preferences: {
      propertyTypes: ["apartment", "condo"],
      minBedrooms: 1,
      maxPrice: 5000,
      locations: ["Manhattan, NY"]
    },
    savedProperties: ["prop-5"],
    applications: [
      {
        propertyId: "prop-5",
        status: "approved",
        appliedAt: "2023-09-15T11:00:00Z"
      }
    ],
    notifications: [
      {
        id: "notif-5",
        type: "application_update",
        message: "Your application for Luxury Condo with River Views has been approved!",
        read: true,
        createdAt: "2023-09-16T09:30:00Z"
      }
    ],
    createdAt: "2023-07-20T14:20:00Z",
    updatedAt: "2023-09-16T09:30:00Z"
  },
  {
    id: "user-5",
    firstName: "David",
    lastName: "Brown",
    email: "david@metrealty.com",
    password: "password123",
    phone: "718-555-8765",
    role: "company",
    companyName: "Metropolitan Realty",
    companyLogo: "https://logo.clearbit.com/metrealty.com",
    avatar: "https://randomuser.me/api/portraits/men/5.jpg",
    verified: true,
    subscription: {
      plan: "standard",
      startDate: "2023-03-10T00:00:00Z",
      endDate: "2024-03-10T00:00:00Z",
      status: "active"
    },
    properties: ["prop-2", "prop-3"],
    applications: [],
    notifications: [],
    createdAt: "2023-02-15T11:45:00Z",
    updatedAt: "2023-09-10T16:20:00Z"
  },
  {
    id: "user-6",
    firstName: "Emily",
    lastName: "Davis",
    email: "emily@gardenstateprops.com",
    password: "password123",
    phone: "973-555-2345",
    role: "company",
    companyName: "Garden State Properties",
    companyLogo: "https://logo.clearbit.com/gardenstateprops.com",
    avatar: "https://randomuser.me/api/portraits/women/6.jpg",
    verified: true,
    subscription: {
      plan: "premium",
      startDate: "2023-05-01T00:00:00Z",
      endDate: "2024-05-01T00:00:00Z",
      status: "active"
    },
    properties: ["prop-4"],
    applications: [],
    notifications: [],
    createdAt: "2023-04-20T09:30:00Z",
    updatedAt: "2023-09-05T14:15:00Z"
  },
  {
    id: "user-7",
    firstName: "Robert",
    lastName: "Wilson",
    email: "robert@historichomesnyc.com",
    password: "password123",
    phone: "718-555-6543",
    role: "company",
    companyName: "Historic Homes NYC",
    companyLogo: "https://logo.clearbit.com/historichomesnyc.com",
    avatar: "https://randomuser.me/api/portraits/men/7.jpg",
    verified: true,
    subscription: {
      plan: "standard",
      startDate: "2023-06-15T00:00:00Z",
      endDate: "2024-06-15T00:00:00Z",
      status: "active"
    },
    properties: ["prop-6"],
    applications: [],
    notifications: [
      {
        id: "notif-6",
        type: "subscription",
        message: "Your subscription will renew in 30 days.",
        read: false,
        createdAt: "2023-10-01T08:00:00Z"
      }
    ],
    createdAt: "2023-06-01T10:15:00Z",
    updatedAt: "2023-10-01T08:00:00Z"
  }
];