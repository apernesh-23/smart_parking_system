// Booking Routes
import express from 'express';
import { createBooking, getUserBookings } from '../controllers/bookingController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// All booking routes require authentication
// POST /api/booking - Create a new booking
router.post('/', protect, createBooking);

// GET /api/booking/user - Get all bookings for logged-in user
router.get('/user', protect, getUserBookings);

export default router;
