// Book Parking Page - Form to book a parking slot
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { parkingAPI, bookingAPI } from '../services/api';

const BookParking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [parking, setParking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    date: '',
    time: '',
    duration: 1
  });

  // Fetch parking details on component mount
  useEffect(() => {
    fetchParkingDetails();
    
    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    setFormData(prev => ({ ...prev, date: today }));
  }, [id]);

  // Fetch parking details from API
  const fetchParkingDetails = async () => {
    try {
      setLoading(true);
      const response = await parkingAPI.getById(id);
      setParking(response.data.data);
      setError('');
    } catch (error) {
      setError('Failed to load parking details');
      console.error('Error fetching parking:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    // Validate form
    if (!formData.date || !formData.time || !formData.duration) {
      setError('Please fill in all fields');
      setSubmitting(false);
      return;
    }

    if (formData.duration < 1) {
      setError('Duration must be at least 1 hour');
      setSubmitting(false);
      return;
    }

    try {
      // Create booking
      await bookingAPI.create({
        parkingId: id,
        date: formData.date,
        time: formData.time,
        duration: parseInt(formData.duration)
      });

      setSuccess(true);
      
      // Redirect to my bookings after 2 seconds
      setTimeout(() => {
        navigate('/my-bookings');
      }, 2000);
    } catch (error) {
      setError(
        error.response?.data?.message || 'Failed to create booking'
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Calculate total price
  const totalPrice = parking
    ? parking.pricePerHour * (parseInt(formData.duration) || 1)
    : 0;

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <div className="text-xl">Loading parking details...</div>
        </div>
      </div>
    );
  }

  if (!parking) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          Parking not found
        </div>
        <Link
          to="/"
          className="mt-4 inline-block text-blue-600 hover:text-blue-700"
        >
          ← Back to Home
        </Link>
      </div>
    );
  }

  if (parking.availableSlots <= 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
          No slots available at this parking location
        </div>
        <Link
          to="/"
          className="inline-block text-blue-600 hover:text-blue-700"
        >
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      {/* Back Button */}
      <Link
        to={`/parking/${id}`}
        className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
      >
        <svg
          className="w-5 h-5 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Parking Details
      </Link>

      {/* Success Message */}
      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          ✅ Booking successful! Redirecting to your bookings...
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Booking Form Card */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Book Parking
        </h1>
        <p className="text-gray-600 mb-6">{parking.name}</p>

        {/* Parking Info Summary */}
        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Price per hour</p>
              <p className="text-xl font-semibold">${parking.pricePerHour}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Available slots</p>
              <p className="text-xl font-semibold">
                {parking.availableSlots} / {parking.totalSlots}
              </p>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Date Input */}
          <div>
            <label
              htmlFor="date"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Date
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Time Input */}
          <div>
            <label
              htmlFor="time"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Time
            </label>
            <input
              type="time"
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Duration Input */}
          <div>
            <label
              htmlFor="duration"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Duration (hours)
            </label>
            <input
              type="number"
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              min="1"
              max="24"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Total Price Display */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-700">
                Total Price:
              </span>
              <span className="text-2xl font-bold text-blue-600">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              {formData.duration || 1} hour(s) × ${parking.pricePerHour}/hour
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting || success}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? 'Processing...' : success ? 'Booking Confirmed!' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookParking;
