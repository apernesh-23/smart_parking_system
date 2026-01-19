// Authentication Middleware - Protects routes that require login
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Middleware function to verify JWT token
export const protect = async (req, res, next) => {
  try {
    // Get token from request header
    // Format: "Bearer <token>"
    let token;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      // Extract token from "Bearer <token>"
      token = req.headers.authorization.split(' ')[1];
    }
    
    // If no token, user is not authenticated
    if (!token) {
      return res.status(401).json({ 
        message: 'Not authorized, no token provided' 
      });
    }
    
    // Verify token using JWT secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find user by ID from token (without password)
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ 
        message: 'User not found' 
      });
    }
    
    // Attach user to request object for use in routes
    req.user = user;
    next(); // Continue to next middleware/route
  } catch (error) {
    return res.status(401).json({ 
      message: 'Not authorized, token failed' 
    });
  }
};
