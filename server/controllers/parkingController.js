// Parking Controller - Handles parking-related operations
import Parking from '../models/Parking.js';

// Get all parking locations
export const getAllParking = async (req, res) => {
  try {
    // Find all parking locations
    const parkings = await Parking.find({});
    
    res.status(200).json({
      message: 'Parking locations retrieved successfully',
      count: parkings.length,
      data: parkings
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Get single parking by ID
export const getParkingById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find parking by ID
    const parking = await Parking.findById(id);
    
    if (!parking) {
      return res.status(404).json({ 
        message: 'Parking not found' 
      });
    }
    
    res.status(200).json({
      message: 'Parking retrieved successfully',
      data: parking
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};
