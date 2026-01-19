// Parking Routes
import express from 'express';
import { getAllParking, getParkingById } from '../controllers/parkingController.js';

const router = express.Router();

// GET /api/parking - Get all parking locations
router.get('/', getAllParking);

// GET /api/parking/:id - Get single parking by ID
router.get('/:id', getParkingById);

export default router;
