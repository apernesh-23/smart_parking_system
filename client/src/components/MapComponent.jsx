// Map Component - Displays Google Maps with parking markers
import { useMemo } from 'react';
import { GoogleMap, useLoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { useState } from 'react';

// Map container styles
const mapContainerStyle = {
  width: '100%',
  height: '100%',
  minHeight: '500px'
};

// Default map center (can be changed based on user location)
const defaultCenter = {
  lat: 40.7128,
  lng: -74.0060
};

const MapComponent = ({ parkings = [], onMarkerClick }) => {
  // Google Maps API key from environment variables
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });

  // State to track which marker's info window is open
  const [selectedParking, setSelectedParking] = useState(null);

  // Map options
  const mapOptions = useMemo(() => ({
    disableDefaultUI: false,
    clickableIcons: true,
    scrollwheel: true
  }), []);

  // Handle marker click
  const handleMarkerClick = (parking) => {
    setSelectedParking(parking);
    if (onMarkerClick) {
      onMarkerClick(parking);
    }
  };

  // Show error if Google Maps failed to load
  if (loadError) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-200 rounded-lg">
        <div className="text-center">
          <p className="text-red-600 mb-2">Error loading Google Maps</p>
          <p className="text-sm text-gray-600">
            Please check your Google Maps API key
          </p>
        </div>
      </div>
    );
  }

  // Show loading state
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-200 rounded-lg">
        <div className="text-xl">Loading map...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full rounded-lg overflow-hidden shadow-lg">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={12}
        center={defaultCenter}
        options={mapOptions}
      >
        {/* Render markers for each parking location */}
        {parkings.map((parking) => (
          <Marker
            key={parking._id}
            position={{
              lat: parking.latitude,
              lng: parking.longitude
            }}
            onClick={() => handleMarkerClick(parking)}
            icon={{
              url: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png',
              scaledSize: new window.google.maps.Size(40, 40)
            }}
          />
        ))}

        {/* Info Window - Shows parking details when marker is clicked */}
        {selectedParking && (
          <InfoWindow
            position={{
              lat: selectedParking.latitude,
              lng: selectedParking.longitude
            }}
            onCloseClick={() => setSelectedParking(null)}
          >
            <div className="p-2">
              <h3 className="font-bold text-lg mb-1">{selectedParking.name}</h3>
              <p className="text-sm text-gray-600 mb-1">{selectedParking.address}</p>
              <p className="text-sm">
                <span className="font-semibold">Available:</span>{' '}
                {selectedParking.availableSlots} / {selectedParking.totalSlots}
              </p>
              <p className="text-sm">
                <span className="font-semibold">Price:</span> ${selectedParking.pricePerHour}/hr
              </p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

export default MapComponent;
