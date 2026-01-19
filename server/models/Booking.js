// Booking Model - Stores booking information
import mongoose from 'mongoose';

// Define Booking Schema (structure of booking data in database)
const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to User model
    required: [true, 'User ID is required']
  },
  parkingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Parking', // Reference to Parking model
    required: [true, 'Parking ID is required']
  },
  date: {
    type: String, // Store as string (e.g., "2024-01-15")
    required: [true, 'Date is required']
  },
  time: {
    type: String, // Store as string (e.g., "14:30")
    required: [true, 'Time is required']
  },
  duration: {
    type: Number, // Duration in hours
    required: [true, 'Duration is required'],
    min: 1,
    default: 1
  },
  totalPrice: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'confirmed'
  }
}, {
  timestamps: true // Automatically add createdAt and updatedAt fields
});

// Create and export Booking model
const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;
