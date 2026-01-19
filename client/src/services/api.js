// API Service - Handles all API calls to backend
import axios from 'axios';

// Base API URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Parking API functions
export const parkingAPI = {
  // Get all parking locations
  getAll: () => api.get('/parking'),
  
  // Get single parking by ID
  getById: (id) => api.get(`/parking/${id}`)
};

// Booking API functions
export const bookingAPI = {
  // Create a new booking
  create: (bookingData) => api.post('/booking', bookingData),
  
  // Get user bookings
  getUserBookings: () => api.get('/booking/user')
};

// AI API functions
export const aiAPI = {
  // Get parking recommendation
  recommend: (data) => api.post('/ai/recommend', data),
  
  // Chat with AI assistant
  chat: (message) => api.post('/ai/chat', { message })
};

export default api;
