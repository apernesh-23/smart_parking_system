// AI Controller - Handles AI-based recommendations and chat
import Parking from '../models/Parking.js';

// Simple rule-based AI recommendation
// Recommends parking based on: distance, price, availability
export const recommendParking = async (req, res) => {
  try {
    const { latitude, longitude, preference = 'distance' } = req.body;
    
    // Validate input
    if (!latitude || !longitude) {
      return res.status(400).json({ 
        message: 'Please provide latitude and longitude' 
      });
    }
    
    // Get all parking locations
    const parkings = await Parking.find({ availableSlots: { $gt: 0 } });
    
    if (parkings.length === 0) {
      return res.status(404).json({ 
        message: 'No available parking found' 
      });
    }
    
    // Calculate distance for each parking (simple distance formula)
    // This is a simplified distance calculation (Haversine would be more accurate)
    const parkingsWithDistance = parkings.map(parking => {
      const distance = Math.sqrt(
        Math.pow(parking.latitude - latitude, 2) + 
        Math.pow(parking.longitude - longitude, 2)
      ) * 111; // Rough conversion to kilometers (1 degree ≈ 111 km)
      
      return {
        ...parking.toObject(),
        distance: parseFloat(distance.toFixed(2))
      };
    });
    
    // Sort based on preference
    let sortedParkings;
    let reason;
    
    switch (preference) {
      case 'distance':
        // Sort by shortest distance
        sortedParkings = parkingsWithDistance.sort((a, b) => a.distance - b.distance);
        reason = `This parking is recommended because it is the closest (${sortedParkings[0].distance} km away).`;
        break;
        
      case 'price':
        // Sort by lowest price
        sortedParkings = parkingsWithDistance.sort((a, b) => a.pricePerHour - b.pricePerHour);
        reason = `This parking is recommended because it has the lowest price ($${sortedParkings[0].pricePerHour}/hour).`;
        break;
        
      case 'availability':
        // Sort by most available slots
        sortedParkings = parkingsWithDistance.sort((a, b) => b.availableSlots - a.availableSlots);
        reason = `This parking is recommended because it has the most available slots (${sortedParkings[0].availableSlots} slots).`;
        break;
        
      default:
        sortedParkings = parkingsWithDistance.sort((a, b) => a.distance - b.distance);
        reason = `This parking is recommended because it is the closest (${sortedParkings[0].distance} km away).`;
    }
    
    const recommended = sortedParkings[0];
    
    res.status(200).json({
      message: 'Parking recommendation generated',
      recommendation: {
        parking: recommended,
        reason: reason
      },
      alternatives: sortedParkings.slice(1, 4) // Top 3 alternatives
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Simple AI Chat Assistant
// Uses predefined responses based on keywords
export const chatAssistant = async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ 
        message: 'Please provide a message' 
      });
    }
    
    const userMessage = message.toLowerCase();
    let response = '';
    
    // Simple rule-based AI responses
    // Check for keywords and provide appropriate response
    
    if (userMessage.includes('cheapest') || userMessage.includes('cheap') || userMessage.includes('price')) {
      const parkings = await Parking.find({ availableSlots: { $gt: 0 } })
        .sort({ pricePerHour: 1 })
        .limit(1);
      
      if (parkings.length > 0) {
        response = `The cheapest parking is "${parkings[0].name}" at $${parkings[0].pricePerHour} per hour. It has ${parkings[0].availableSlots} available slots.`;
      } else {
        response = 'Sorry, no parking is currently available.';
      }
    }
    else if (userMessage.includes('nearest') || userMessage.includes('closest') || userMessage.includes('near')) {
      response = 'To find the nearest parking, please share your location. I can then recommend the closest parking spot to you.';
    }
    else if (userMessage.includes('available') || userMessage.includes('slot') || userMessage.includes('space')) {
      const parkings = await Parking.find({ availableSlots: { $gt: 0 } });
      const totalAvailable = parkings.reduce((sum, p) => sum + p.availableSlots, 0);
      
      if (parkings.length > 0) {
        response = `Yes! There are ${parkings.length} parking locations with available slots. Total ${totalAvailable} slots are available right now.`;
      } else {
        response = 'Sorry, no parking slots are currently available.';
      }
    }
    else if (userMessage.includes('hello') || userMessage.includes('hi') || userMessage.includes('hey')) {
      response = 'Hello! I can help you find parking. Ask me about the cheapest parking, nearest parking, or availability.';
    }
    else if (userMessage.includes('help')) {
      response = 'I can help you with:\n- Finding the cheapest parking\n- Finding the nearest parking\n- Checking parking availability\n- Getting parking recommendations\n\nJust ask me a question!';
    }
    else {
      response = 'I can help you find parking. Try asking:\n- "Which parking is cheapest?"\n- "Which parking is nearest?"\n- "Is parking available now?"\n- Or share your location for personalized recommendations!';
    }
    
    res.status(200).json({
      message: 'Chat response generated',
      response: response
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};
