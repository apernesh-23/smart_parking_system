// Parking Model - Stores parking location information
import mongoose from 'mongoose';

// Define Parking Schema (structure of parking data in database)
const parkingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Parking name is required'],
    trim: true
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
    trim: true
  },
  latitude: {
    type: Number,
    required: [true, 'Latitude is required'],
    min: -90,
    max: 90
  },
  longitude: {
    type: Number,
    required: [true, 'Longitude is required'],
    min: -180,
    max: 180
  },
  totalSlots: {
    type: Number,
    required: [true, 'Total slots is required'],
    min: 1
  },
  availableSlots: {
    type: Number,
    required: [true, 'Available slots is required'],
    min: 0,
    // Available slots cannot exceed total slots
    validate: {
      validator: function(value) {
        return value <= this.totalSlots;
      },
      message: 'Available slots cannot exceed total slots'
    }
  },
  pricePerHour: {
    type: Number,
    required: [true, 'Price per hour is required'],
    min: 0
  },
  description: {
    type: String,
    default: ''
  }
}, {
  timestamps: true // Automatically add createdAt and updatedAt fields
});

// Create and export Parking model
const Parking = mongoose.model('Parking', parkingSchema);

export default Parking;
