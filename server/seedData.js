// Seed Data Script - Populates database with sample parking data
// Run this once to add sample parking locations
// Usage: node server/seedData.js

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Parking from './models/Parking.js';

dotenv.config();

// Sample parking data
// const sampleParkings = [
//   {
//     name: 'Downtown Central Parking',
//     address: '123 Main Street, Downtown',
//     latitude: 40.7128,
//     longitude: -74.0060,
//     totalSlots: 50,
//     availableSlots: 25,
//     pricePerHour: 5.00,
//     description: 'Convenient parking in the heart of downtown'
//   },
//   {
//     name: 'Mall Parking Lot',
//     address: '456 Shopping Avenue',
//     latitude: 40.7589,
//     longitude: -73.9851,
//     totalSlots: 100,
//     availableSlots: 60,
//     pricePerHour: 3.50,
//     description: 'Large parking lot near shopping mall'
//   },
//   {
//     name: 'Airport Express Parking',
//     address: '789 Airport Road',
//     latitude: 40.6413,
//     longitude: -73.7781,
//     totalSlots: 200,
//     availableSlots: 150,
//     pricePerHour: 8.00,
//     description: 'Premium parking near airport'
//   },
//   {
//     name: 'City Park Parking',
//     address: '321 Park Boulevard',
//     latitude: 40.7489,
//     longitude: -73.9680,
//     totalSlots: 30,
//     availableSlots: 15,
//     pricePerHour: 4.00,
//     description: 'Affordable parking near city park'
//   },
//   {
//     name: 'Business District Parking',
//     address: '654 Corporate Street',
//     latitude: 40.7505,
//     longitude: -73.9934,
//     totalSlots: 75,
//     availableSlots: 40,
//     pricePerHour: 6.50,
//     description: 'Parking for business professionals'
//   },
//   {
//     name: 'University Parking',
//     address: '987 College Avenue',
//     latitude: 40.8075,
//     longitude: -73.9625,
//     totalSlots: 120,
//     availableSlots: 80,
//     pricePerHour: 2.50,
//     description: 'Student-friendly parking rates'
//   }
// ];
const sampleParkings = [
  {
    name: 'Connaught Place Parking A',
    address: 'Block A, Connaught Place, New Delhi',
    latitude: 28.6328,
    longitude: 77.2197,
    totalSlots: 120,
    availableSlots: 60,
    pricePerHour: 30,
    description: 'Premium parking near CP market area'
  },
  {
    name: 'Connaught Place Multilevel Parking',
    address: 'P Block, Connaught Place, New Delhi',
    latitude: 28.6304,
    longitude: 77.2220,
    totalSlots: 250,
    availableSlots: 140,
    pricePerHour: 35,
    description: 'Large multilevel parking in CP'
  },
  {
    name: 'Karol Bagh Parking Lot',
    address: 'Ajmal Khan Road, Karol Bagh, New Delhi',
    latitude: 28.6516,
    longitude: 77.1906,
    totalSlots: 180,
    availableSlots: 90,
    pricePerHour: 20,
    description: 'Parking near major shopping street'
  },
  {
    name: 'Rajouri Garden Metro Parking',
    address: 'Rajouri Garden Metro Station, New Delhi',
    latitude: 28.6426,
    longitude: 77.1208,
    totalSlots: 200,
    availableSlots: 130,
    pricePerHour: 25,
    description: 'Secure metro parking facility'
  },
  {
    name: 'Saket Select Citywalk Parking',
    address: 'Select Citywalk Mall, Saket, New Delhi',
    latitude: 28.5286,
    longitude: 77.2195,
    totalSlots: 300,
    availableSlots: 180,
    pricePerHour: 40,
    description: 'Mall parking with high availability'
  },
  {
    name: 'Hauz Khas Market Parking',
    address: 'Hauz Khas Village, New Delhi',
    latitude: 28.5494,
    longitude: 77.2001,
    totalSlots: 90,
    availableSlots: 40,
    pricePerHour: 25,
    description: 'Parking near Hauz Khas Village'
  },
  {
    name: 'AIIMS Metro Parking',
    address: 'AIIMS Metro Station, New Delhi',
    latitude: 28.5665,
    longitude: 77.2090,
    totalSlots: 150,
    availableSlots: 80,
    pricePerHour: 20,
    description: 'Metro station parking'
  },
  {
    name: 'Vasant Kunj DLF Mall Parking',
    address: 'DLF Promenade, Vasant Kunj, New Delhi',
    latitude: 28.5421,
    longitude: 77.1579,
    totalSlots: 350,
    availableSlots: 210,
    pricePerHour: 45,
    description: 'Premium mall parking'
  },
  {
    name: 'Lajpat Nagar Central Market Parking',
    address: 'Lajpat Nagar II, New Delhi',
    latitude: 28.5677,
    longitude: 77.2433,
    totalSlots: 160,
    availableSlots: 75,
    pricePerHour: 20,
    description: 'Parking near busy central market'
  },
  {
    name: 'Khan Market Parking',
    address: 'Khan Market, New Delhi',
    latitude: 28.6004,
    longitude: 77.2273,
    totalSlots: 110,
    availableSlots: 55,
    pricePerHour: 25,
    description: 'Parking at posh market area'
  },
  {
    name: 'New Delhi Railway Station Parking',
    address: 'Ajmeri Gate Side, New Delhi',
    latitude: 28.6430,
    longitude: 77.2194,
    totalSlots: 400,
    availableSlots: 260,
    pricePerHour: 50,
    description: 'Parking near railway station'
  },
  {
    name: 'Indira Gandhi Airport Parking T3',
    address: 'IGI Airport Terminal 3, New Delhi',
    latitude: 28.5562,
    longitude: 77.1000,
    totalSlots: 500,
    availableSlots: 350,
    pricePerHour: 70,
    description: 'Premium airport terminal parking'
  },
  {
    name: 'Rohini Sector 3 Parking',
    address: 'Sector 3, Rohini, Delhi',
    latitude: 28.7074,
    longitude: 77.1110,
    totalSlots: 130,
    availableSlots: 70,
    pricePerHour: 15,
    description: 'Residential and market parking'
  },
  {
    name: 'Rohini City Centre Mall Parking',
    address: 'Unity One Mall, Rohini, Delhi',
    latitude: 28.7016,
    longitude: 77.1305,
    totalSlots: 220,
    availableSlots: 140,
    pricePerHour: 30,
    description: 'Mall parking area'
  },
  {
    name: 'Dwarka Sector 21 Metro Parking',
    address: 'Sector 21 Metro Station, Dwarka, Delhi',
    latitude: 28.5548,
    longitude: 77.0640,
    totalSlots: 280,
    availableSlots: 200,
    pricePerHour: 20,
    description: 'Metro interchange parking'
  },
  {
    name: 'Dwarka Sector 10 Market Parking',
    address: 'Sector 10, Dwarka, Delhi',
    latitude: 28.5871,
    longitude: 77.0522,
    totalSlots: 100,
    availableSlots: 50,
    pricePerHour: 15,
    description: 'Community market parking'
  },
  {
    name: 'South Extension Market Parking',
    address: 'South Ex Part I, New Delhi',
    latitude: 28.5737,
    longitude: 77.2246,
    totalSlots: 140,
    availableSlots: 60,
    pricePerHour: 30,
    description: 'Parking near premium shopping area'
  },
  {
    name: 'Okhla NSIC Exhibition Parking',
    address: 'NSIC Grounds, Okhla, New Delhi',
    latitude: 28.5483,
    longitude: 77.2682,
    totalSlots: 300,
    availableSlots: 190,
    pricePerHour: 25,
    description: 'Large event and exhibition ground parking'
  },
  {
    name: 'Chandni Chowk Multilevel Parking',
    address: 'Gandhi Maidan, Chandni Chowk, Delhi',
    latitude: 28.6562,
    longitude: 77.2301,
    totalSlots: 450,
    availableSlots: 280,
    pricePerHour: 35,
    description: 'Huge parking for old Delhi'
  },
  {
    name: 'Red Fort Parking',
    address: 'Netaji Subhash Marg, Delhi',
    latitude: 28.6569,
    longitude: 77.2410,
    totalSlots: 250,
    availableSlots: 150,
    pricePerHour: 40,
    description: 'Tourist parking near Red Fort'
  },
  {
    name: 'Jama Masjid Parking',
    address: 'Gate No. 3, Jama Masjid, Delhi',
    latitude: 28.6507,
    longitude: 77.2350,
    totalSlots: 180,
    availableSlots: 90,
    pricePerHour: 20,
    description: 'Historic area parking'
  },
  {
    name: 'Sarojini Nagar Market Parking',
    address: 'Sarojini Nagar, New Delhi',
    latitude: 28.5754,
    longitude: 77.1995,
    totalSlots: 210,
    availableSlots: 110,
    pricePerHour: 20,
    description: 'Parking for popular street market'
  },
  {
    name: 'Janakpuri District Centre Parking',
    address: 'District Centre, Janakpuri, Delhi',
    latitude: 28.6218,
    longitude: 77.0881,
    totalSlots: 260,
    availableSlots: 160,
    pricePerHour: 25,
    description: 'Commercial area parking'
  },
  {
    name: 'Pitampura Metro Parking',
    address: 'Pitampura Metro Station, Delhi',
    latitude: 28.6947,
    longitude: 77.1338,
    totalSlots: 150,
    availableSlots: 100,
    pricePerHour: 15,
    description: 'Metro parking facility'
  },
  {
    name: 'Ashok Vihar Phase 1 Parking',
    address: 'Ashok Vihar Phase 1, Delhi',
    latitude: 28.6923,
    longitude: 77.1791,
    totalSlots: 90,
    availableSlots: 40,
    pricePerHour: 10,
    description: 'Residential block parking'
  },
  {
    name: 'Nehru Place Metro Parking',
    address: 'Nehru Place Metro Station, Delhi',
    latitude: 28.5490,
    longitude: 77.2510,
    totalSlots: 220,
    availableSlots: 130,
    pricePerHour: 25,
    description: 'Tech hub parking area'
  },
  {
    name: 'Pragati Maidan Parking',
    address: 'Pragati Maidan Gate 10, Delhi',
    latitude: 28.6189,
    longitude: 77.2432,
    totalSlots: 500,
    availableSlots: 330,
    pricePerHour: 40,
    description: 'Exhibition centre parking'
  },
  {
    name: 'Sarita Vihar Parking',
    address: 'Sarita Vihar, New Delhi',
    latitude: 28.5312,
    longitude: 77.2928,
    totalSlots: 110,
    availableSlots: 70,
    pricePerHour: 15,
    description: 'Residential area parking'
  },
  {
    name: 'Mehrauli Archaeological Park Parking',
    address: 'Mehrauli, New Delhi',
    latitude: 28.5259,
    longitude: 77.1856,
    totalSlots: 80,
    availableSlots: 40,
    pricePerHour: 20,
    description: 'Parking near historic monuments'
  },
  {
    name: 'Akshardham Temple Parking',
    address: 'Akshardham Complex, New Delhi',
    latitude: 28.6127,
    longitude: 77.2773,
    totalSlots: 600,
    availableSlots: 450,
    pricePerHour: 30,
    description: 'Huge parking for visitors'
  },
  {
    name: 'Green Park Market Parking',
    address: 'Green Park Main, New Delhi',
    latitude: 28.5644,
    longitude: 77.2066,
    totalSlots: 120,
    availableSlots: 70,
    pricePerHour: 20,
    description: 'Market area parking'
  },
  {
    name: 'Punjabi Bagh Club Road Parking',
    address: 'Club Road, Punjabi Bagh, Delhi',
    latitude: 28.6741,
    longitude: 77.1235,
    totalSlots: 100,
    availableSlots: 50,
    pricePerHour: 20,
    description: 'Parking for nightlife area'
  },
  {
    name: 'Nangloi Metro Parking',
    address: 'Nangloi Metro Station, Delhi',
    latitude: 28.6787,
    longitude: 77.0673,
    totalSlots: 140,
    availableSlots: 90,
    pricePerHour: 10,
    description: 'Affordable metro parking'
  },
  {
    name: 'Shalimar Bagh Parking',
    address: 'Shalimar Bagh, Delhi',
    latitude: 28.7097,
    longitude: 77.1527,
    totalSlots: 95,
    availableSlots: 45,
    pricePerHour: 15,
    description: 'Residential community parking'
  },
  {
    name: 'Chhatarpur Metro Parking',
    address: 'Chhatarpur Metro Station, Delhi',
    latitude: 28.5036,
    longitude: 77.1753,
    totalSlots: 180,
    availableSlots: 100,
    pricePerHour: 20,
    description: 'Metro station parking'
  },
  {
    name: 'ITO Office Complex Parking',
    address: 'ITO, Vikas Marg, Delhi',
    latitude: 28.6280,
    longitude: 77.2454,
    totalSlots: 300,
    availableSlots: 180,
    pricePerHour: 35,
    description: 'Parking for offices and govt buildings'
  },
  {
    name: 'Greater Kailash M Block Parking',
    address: 'GK-I M Block Market, Delhi',
    latitude: 28.5545,
    longitude: 77.2401,
    totalSlots: 150,
    availableSlots: 90,
    pricePerHour: 30,
    description: 'Posh market parking'
  },
  {
    name: 'Narela Bus Terminal Parking',
    address: 'Narela, Delhi',
    latitude: 28.8519,
    longitude: 77.0928,
    totalSlots: 200,
    availableSlots: 130,
    pricePerHour: 15,
    description: 'Parking at bus terminal'
  },
  {
    name: 'Mandir Marg Parking',
    address: 'Mandir Marg, Connaught Place, Delhi',
    latitude: 28.6348,
    longitude: 77.2076,
    totalSlots: 140,
    availableSlots: 70,
    pricePerHour: 25,
    description: 'Central Delhi parking'
  },
  {
    name: 'Civil Lines Parking',
    address: 'Near Civil Lines Metro Station, Delhi',
    latitude: 28.6825,
    longitude: 77.2242,
    totalSlots: 120,
    availableSlots: 60,
    pricePerHour: 20,
    description: 'Quiet neighbourhood parking'
  },
  {
    name: 'Patel Nagar Market Parking',
    address: 'West Patel Nagar, Delhi',
    latitude: 28.6515,
    longitude: 77.1742,
    totalSlots: 160,
    availableSlots: 100,
    pricePerHour: 15,
    description: 'Local market parking area'
  },
  {
    name: 'Dilshad Garden Metro Parking',
    address: 'Dilshad Garden Metro Station, Delhi',
    latitude: 28.6769,
    longitude: 77.3150,
    totalSlots: 200,
    availableSlots: 130,
    pricePerHour: 10,
    description: 'Affordable metro station parking'
  },
  {
    name: 'Yamuna Vihar Parking',
    address: 'Yamuna Vihar C Block, Delhi',
    latitude: 28.6983,
    longitude: 77.2778,
    totalSlots: 90,
    availableSlots: 50,
    pricePerHour: 10,
    description: 'Residential parking area'
  },
  {
    name: 'Seelampur Market Parking',
    address: 'Seelampur Market, Delhi',
    latitude: 28.6758,
    longitude: 77.2771,
    totalSlots: 140,
    availableSlots: 80,
    pricePerHour: 10,
    description: 'Busy market parking'
  },
  {
    name: 'New Friends Colony Parking',
    address: 'NFC Market, New Delhi',
    latitude: 28.5621,
    longitude: 77.2877,
    totalSlots: 160,
    availableSlots: 90,
    pricePerHour: 25,
    description: 'Popular restaurant area parking'
  },
  {
    name: 'Sadar Bazaar Parking',
    address: 'Sadar Bazaar, Delhi',
    latitude: 28.6531,
    longitude: 77.2074,
    totalSlots: 210,
    availableSlots: 120,
    pricePerHour: 15,
    description: 'Wholesale market parking'
  },
  {
    name: 'Model Town 1 Parking',
    address: 'Model Town Phase 1, Delhi',
    latitude: 28.7044,
    longitude: 77.1939,
    totalSlots: 100,
    availableSlots: 60,
    pricePerHour: 15,
    description: 'Residential and commercial parking'
  },
  {
    name: 'Kalkaji Main Market Parking',
    address: 'Kalkaji, New Delhi',
    latitude: 28.5423,
    longitude: 77.2581,
    totalSlots: 180,
    availableSlots: 120,
    pricePerHour: 20,
    description: 'Parking near Kalkaji Mandir'
  },
  {
    name: 'Qutub Minar Parking',
    address: 'Qutub Minar Complex, Delhi',
    latitude: 28.5245,
    longitude: 77.1855,
    totalSlots: 300,
    availableSlots: 200,
    pricePerHour: 30,
    description: 'Tourist attraction parking'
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
