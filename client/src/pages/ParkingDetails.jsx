// Parking Details Page - Shows detailed information about a parking location
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { parkingAPI } from '../services/api';

const ParkingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [parking, setParking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch parking details on component mount
  useEffect(() => {
    fetchParkingDetails();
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

  // Calculate availability percentage
  const availabilityPercentage = parking
    ? (parking.availableSlots / parking.totalSlots) * 100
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

  if (error || !parking) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error || 'Parking not found'}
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

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link
        to="/"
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
        Back to Home
      </Link>

      {/* Parking Details Card */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {parking.name}
          </h1>
          <p className="text-gray-600 text-lg">📍 {parking.address}</p>
        </div>

        {/* Description */}
        {parking.description && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Description</h2>
            <p className="text-gray-700">{parking.description}</p>
          </div>
        )}

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Availability */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-700 mb-2">Availability</h3>
            <div className="mb-2">
              <span className="text-2xl font-bold text-blue-600">
                {parking.availableSlots}
              </span>
              <span className="text-gray-600"> / {parking.totalSlots} slots</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full ${
                  availabilityPercentage > 50
                    ? 'bg-green-500'
                    : availabilityPercentage > 25
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}
                style={{ width: `${availabilityPercentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {availabilityPercentage.toFixed(0)}% available
            </p>
          </div>

          {/* Price */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-700 mb-2">Pricing</h3>
            <div className="text-3xl font-bold text-green-600">
              ${parking.pricePerHour}
              <span className="text-lg text-gray-600"> / hour</span>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Payment required at booking
            </p>
          </div>

          {/* Location */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-700 mb-2">Location</h3>
            <p className="text-gray-600 text-sm mb-1">
              Latitude: {parking.latitude}
            </p>
            <p className="text-gray-600 text-sm">
              Longitude: {parking.longitude}
            </p>
          </div>

          {/* Status */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-700 mb-2">Status</h3>
            {parking.availableSlots > 0 ? (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                ✓ Available
              </span>
            ) : (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                ✗ Full
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          {parking.availableSlots > 0 ? (
            <Link
              to={`/parking/${parking._id}/book`}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center py-3 px-6 rounded-lg font-semibold transition-colors"
            >
              Book This Parking
            </Link>
          ) : (
            <button
              disabled
              className="flex-1 bg-gray-400 text-white text-center py-3 px-6 rounded-lg font-semibold cursor-not-allowed"
            >
              No Slots Available
            </button>
          )}
          <Link
            to="/"
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 text-center py-3 px-6 rounded-lg font-semibold transition-colors"
          >
            Browse Other Parking
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ParkingDetails;
