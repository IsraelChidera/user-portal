// Mock API service to simulate backend calls
import { properties } from './propertyData';
import { users } from './userData';

// Add delay to simulate network request
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const api = {
  properties: {
    // Get all properties
    getAll: async () => {
      await delay(800);
      return properties;
    },
    
    // Get a single property by ID
    getById: async (id) => {
      await delay(600);
      const property = properties.find(p => p.id === id);
      if (!property) {
        throw new Error('Property not found');
      }
      return property;
    },
    
    // Get featured properties
    getFeatured: async () => {
      await delay(700);
      return properties.filter(p => p.featured);
    },
    
    // Get properties near a location (lat, lng)
    getNearby: async (lat, lng, radius = 10) => {
      await delay(900);
      // In a real app, we would calculate distance between properties and the given coordinates
      // For mock purposes, we'll just return a subset of properties
      return properties.filter(p => p.nearby);
    },
    
    // Search properties by criteria
    search: async (criteria) => {
      await delay(1000);
      let results = [...properties];
      
      if (criteria.type) {
        results = results.filter(p => p.type === criteria.type);
      }
      
      if (criteria.minPrice) {
        results = results.filter(p => p.price >= criteria.minPrice);
      }
      
      if (criteria.maxPrice) {
        results = results.filter(p => p.price <= criteria.maxPrice);
      }
      
      if (criteria.bedrooms) {
        results = results.filter(p => p.bedrooms >= criteria.bedrooms);
      }
      
      if (criteria.bathrooms) {
        results = results.filter(p => p.bathrooms >= criteria.bathrooms);
      }
      
      return results;
    }
  },
  
  users: {
    // Login user
    login: async (email, password) => {
      await delay(1000);
      const user = users.find(u => u.email === email);
      
      if (!user || user.password !== password) {
        throw new Error('Invalid email or password');
      }
      
      // Don't return the password in the response
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    },
    
    // Register user
    register: async (userData) => {
      await delay(1200);
      // Check if email already exists
      if (users.some(u => u.email === userData.email)) {
        throw new Error('Email already in use');
      }
      
      // In a real app, we would save the user to the database
      // For mock purposes, we'll just return the user data
      const newUser = {
        id: `user-${users.length + 1}`,
        ...userData,
        createdAt: new Date().toISOString()
      };
      
      // Don't return the password in the response
      const { password: _, ...userWithoutPassword } = newUser;
      return userWithoutPassword;
    },
    
    // Get user profile
    getProfile: async (userId) => {
      await delay(700);
      const user = users.find(u => u.id === userId);
      
      if (!user) {
        throw new Error('User not found');
      }
      
      // Don't return the password in the response
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
  }
};

export default api;