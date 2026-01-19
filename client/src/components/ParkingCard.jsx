// Parking Card Component - Displays parking information in a card
import { Link } from 'react-router-dom';

const ParkingCard = ({ parking }) => {
  // Calculate availability percentage
  const availabilityPercentage = (parking.availableSlots / parking.totalSlots) * 100;

  // Determine availability color based on percentage
  const getAvailabilityColor = () => {
    if (availabilityPercentage > 50) return 'text-green-600';
    if (availabilityPercentage > 25) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6">
      {/* Parking Name */}
      <h3 className="text-xl font-bold text-gray-800 mb-2">
        {parking.name}
      </h3>

      {/* Address */}
      <p className="text-gray-600 mb-4 text-sm">
        📍 {parking.address}
      </p>

      {/* Availability Info */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Availability</span>
          <span className={`font-semibold ${getAvailabilityColor()}`}>
            {parking.availableSlots} / {parking.totalSlots} slots
          </span>
        </div>
        
        {/* Availability Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${
              availabilityPercentage > 50
                ? 'bg-green-500'
                : availabilityPercentage > 25
                ? 'bg-yellow-500'
                : 'bg-red-500'
            }`}
            style={{ width: `${availabilityPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Price */}
      <div className="mb-4">
        <span className="text-2xl font-bold text-blue-600">
          ${parking.pricePerHour}
        </span>
        <span className="text-gray-600 text-sm"> / hour</span>
      </div>

      {/* Description */}
      {parking.description && (
        <p className="text-gray-600 text-sm mb-4">
          {parking.description}
        </p>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <Link
          to={`/parking/${parking._id}`}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded transition-colors"
        >
          View Details
        </Link>
        {parking.availableSlots > 0 && (
          <Link
            to={`/parking/${parking._id}/book`}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded transition-colors"
          >
            Book Now
          </Link>
        )}
      </div>
    </div>
  );
};

export default ParkingCard;
