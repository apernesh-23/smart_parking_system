// Seed Data Script - Populates database with sample parking data
// Run this once to add sample parking locations
// Usage: node server/seedData.js

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Parking from './models/Parking.js';

dotenv.config();

// Sample parking data
const sampleParkings = [
  {
    name: 'Downtown Central Parking',
    address: '123 Main Street, Downtown',
    latitude: 40.7128,
    longitude: -74.0060,
    totalSlots: 50,
    availableSlots: 25,
    pricePerHour: 5.00,
    description: 'Convenient parking in the heart of downtown'
  },
  {
    name: 'Mall Parking Lot',
    address: '456 Shopping Avenue',
    latitude: 40.7589,
    longitude: -73.9851,
    totalSlots: 100,
    availableSlots: 60,
    pricePerHour: 3.50,
    description: 'Large parking lot near shopping mall'
  },
  {
    name: 'Airport Express Parking',
    address: '789 Airport Road',
    latitude: 40.6413,
    longitude: -73.7781,
    totalSlots: 200,
    availableSlots: 150,
    pricePerHour: 8.00,
    description: 'Premium parking near airport'
  },
  {
    name: 'City Park Parking',
    address: '321 Park Boulevard',
    latitude: 40.7489,
    longitude: -73.9680,
    totalSlots: 30,
    availableSlots: 15,
    pricePerHour: 4.00,
    description: 'Affordable parking near city park'
  },
  {
    name: 'Business District Parking',
    address: '654 Corporate Street',
    latitude: 40.7505,
    longitude: -73.9934,
    totalSlots: 75,
    availableSlots: 40,
    pricePerHour: 6.50,
    description: 'Parking for business professionals'
  },
  {
    name: 'University Parking',
    address: '987 College Avenue',
    latitude: 40.8075,
    longitude: -73.9625,
    totalSlots: 120,
    availableSlots: 80,
    pricePerHour: 2.50,
    description: 'Student-friendly parking rates'
  }
];

// Function to seed database
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/smart_parking');
    console.log('✅ Connected to MongoDB');
    
    // Clear existing parking data (optional - comment out if you want to keep existing data)
    await Parking.deleteMany({});
    console.log('🗑️  Cleared existing parking data');
    
    // Insert sample parking data
    const createdParkings = await Parking.insertMany(sampleParkings);
    console.log(`✅ Created ${createdParkings.length} parking locations`);
    
    // Close connection
    await mongoose.connection.close();
    console.log('✅ Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seed function
seedDatabase();
