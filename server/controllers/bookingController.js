// Booking Controller - Handles booking-related operations
import Booking from '../models/Booking.js';
import Parking from '../models/Parking.js';

// Create a new booking
export const createBooking = async (req, res) => {
  try {
    const { parkingId, date, time, duration } = req.body;
    const userId = req.user.id; // Get user ID from authenticated user
    
    // Validate input
    if (!parkingId || !date || !time || !duration) {
      return res.status(400).json({ 
        message: 'Please provide parkingId, date, time, and duration' 
      });
    }
    
    // Check if parking exists
    const parking = await Parking.findById(parkingId);
    if (!parking) {
      return res.status(404).json({ 
        message: 'Parking not found' 
      });
    }
    
    // Check if parking has available slots
    if (parking.availableSlots <= 0) {
      return res.status(400).json({ 
        message: 'No available slots at this parking' 
      });
    }
    
    // Calculate total price
    const totalPrice = parking.pricePerHour * duration;
    
    // Create booking
    const booking = await Booking.create({
      userId,
      parkingId,
      date,
      time,
      duration,
      totalPrice,
      status: 'confirmed'
    });
    
    // Decrease available slots
    parking.availableSlots -= 1;
    await parking.save();
    
    // Populate booking with parking details
    await booking.populate('parkingId', 'name address latitude longitude pricePerHour');
    
    res.status(201).json({
      message: 'Booking created successfully',
      data: booking
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Get all bookings for a user
export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user.id; // Get user ID from authenticated user
    
    // Find all bookings for this user
    // Populate parking details so we get full parking information
    const bookings = await Booking.find({ userId })
      .populate('parkingId', 'name address latitude longitude pricePerHour')
      .sort({ createdAt: -1 }); // Sort by newest first
    
    res.status(200).json({
      message: 'Bookings retrieved successfully',
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};
