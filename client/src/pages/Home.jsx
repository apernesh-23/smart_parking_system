// Home Page - Displays map and list of parking locations
import { useState, useEffect } from 'react';
import { parkingAPI, aiAPI } from '../services/api';
import MapComponent from '../components/MapComponent';
import ParkingCard from '../components/ParkingCard';
import AIChatBox from '../components/AIChatBox';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [parkings, setParkings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [recommendation, setRecommendation] = useState(null);
  const [showRecommendation, setShowRecommendation] = useState(false);
  const navigate = useNavigate();

  // Fetch all parking locations on component mount
  useEffect(() => {
    fetchParkings();
  }, []);

  // Fetch parking locations from API
  const fetchParkings = async () => {
    try {
      setLoading(true);
      const response = await parkingAPI.getAll();
      setParkings(response.data.data || []);
      setError('');
    } catch (error) {
      setError('Failed to load parking locations');
      console.error('Error fetching parkings:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle marker click on map
  const handleMarkerClick = (parking) => {
    // Navigate to parking details page
    navigate(`/parking/${parking._id}`);
  };

  // Get AI recommendation
  const handleGetRecommendation = async (preference = 'distance') => {
    try {
      // Get user's current location (or use default)
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          const response = await aiAPI.recommend({
            latitude,
            longitude,
            preference
          });
          setRecommendation(response.data);
          setShowRecommendation(true);
        },
        async () => {
          // If geolocation fails, use default location
          const response = await aiAPI.recommend({
            latitude: 40.7128,
            longitude: -74.0060,
            preference
          });
          setRecommendation(response.data);
          setShowRecommendation(true);
        }
      );
    } catch (error) {
      console.error('Error getting recommendation:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Find Your Perfect Parking Spot
        </h1>
        <p className="text-gray-600">
          Browse available parking locations and book your spot
        </p>
      </div>

      {/* AI Recommendation Section */}
      <div className="mb-6 bg-blue-50 p-4 rounded-lg">
        <h2 className="text-xl font-semibold mb-3">🤖 AI Recommendations</h2>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleGetRecommendation('distance')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors"
          >
            Nearest Parking
          </button>
          <button
            onClick={() => handleGetRecommendation('price')}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors"
          >
            Cheapest Parking
          </button>
          <button
            onClick={() => handleGetRecommendation('availability')}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded transition-colors"
          >
            Most Available
          </button>
        </div>

        {/* Show Recommendation */}
        {showRecommendation && recommendation && (
          <div className="mt-4 bg-white p-4 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-lg mb-2">✨ Recommended Parking</h3>
            <p className="text-gray-700 mb-3">{recommendation.recommendation.reason}</p>
            <div className="bg-gray-50 p-3 rounded">
              <h4 className="font-semibold">{recommendation.recommendation.parking.name}</h4>
              <p className="text-sm text-gray-600">
                {recommendation.recommendation.parking.address}
              </p>
              <p className="text-sm">
                <span className="font-semibold">Price:</span> $
                {recommendation.recommendation.parking.pricePerHour}/hr
              </p>
              <p className="text-sm">
                <span className="font-semibold">Available:</span>{' '}
                {recommendation.recommendation.parking.availableSlots} slots
              </p>
            </div>
            <button
              onClick={() => setShowRecommendation(false)}
              className="mt-2 text-blue-600 hover:text-blue-700 text-sm"
            >
              Close
            </button>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="text-center py-12">
          <div className="text-xl">Loading parking locations...</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map Section */}
          <div className="lg:sticky lg:top-4 h-[600px]">
            <h2 className="text-xl font-semibold mb-4">📍 Map View</h2>
            <MapComponent
              parkings={parkings}
              onMarkerClick={handleMarkerClick}
            />
          </div>

          {/* Parking List Section */}
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Available Parking ({parkings.length})
            </h2>
            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {parkings.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No parking locations available
                </div>
              ) : (
                parkings.map((parking) => (
                  <ParkingCard key={parking._id} parking={parking} />
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* AI Chat Box */}
      <AIChatBox />
    </div>
  );
};

export default Home;
