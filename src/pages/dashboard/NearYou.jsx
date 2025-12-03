import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../layout/dashboard';
import api from '../../services/mock/api';

const NearYou = () => {
  const [nearbyProperties, setNearbyProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'map'
  
  // Mock user coordinates - in a real app, this would come from browser geolocation
  const defaultCoordinates = { lat: 40.7128, lng: -74.0060 }; // New York City
  
  useEffect(() => {
    const fetchUserLocation = () => {
      // In a real app, we would use the browser's geolocation API
      // For now, we'll use mock coordinates
      setUserLocation(defaultCoordinates);
      return defaultCoordinates;
    };
    
    const fetchNearbyProperties = async () => {
      try {
        setIsLoading(true);
        const coordinates = fetchUserLocation();
        const properties = await api.properties.getNearby(coordinates.lat, coordinates.lng);
        setNearbyProperties(properties);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching nearby properties:', error);
        setError('Failed to load nearby properties. Please try again.');
        setIsLoading(false);
      }
    };
    
    fetchNearbyProperties();
  }, []);
  
  const toggleViewMode = () => {
    setViewMode(viewMode === 'grid' ? 'map' : 'grid');
  };
  
  // Render map view (simplified for mock purposes)
  const renderMapView = () => {
    return (
      <div className="bg-gray-100 rounded-lg overflow-hidden h-[600px] relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Map View</h3>
            <p className="text-gray-600 mb-4">In a real application, this would display an interactive map with property markers.</p>
            <p className="text-gray-500 text-sm">Properties shown: {nearbyProperties.length}</p>
          </div>
        </div>
        
        {/* Property list sidebar */}
        <div className="absolute top-4 right-4 bottom-4 w-80 bg-white rounded-lg shadow-lg overflow-y-auto p-4">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Nearby Properties</h3>
          <div className="space-y-4">
            {nearbyProperties.map((property) => (
              <div key={property.id} className="flex border-b border-gray-200 pb-4">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-20 h-20 object-cover rounded-md mr-3"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{property.title}</h4>
                  <p className="text-gray-600 text-sm">{property.location.address}</p>
                  <p className="text-blue-600 font-medium">${property.price}/mo</p>
                  <Link
                    to={`/properties/${property.id}`}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  // Render grid view
  const renderGridView = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {nearbyProperties.map((property) => (
          <div key={property.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
            <div className="relative">
              <img
                src={property.images[0]}
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-sm font-medium">
                ${property.price}/mo
              </div>
              {property.featured && (
                <div className="absolute top-2 left-2 bg-yellow-500 text-white px-2 py-1 rounded text-sm font-medium">
                  Featured
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {property.title}
              </h3>
              <p className="text-gray-600 text-sm mb-2">
                {property.location.address}, {property.location.city}
              </p>
              <div className="flex flex-wrap gap-2 mb-3">
                {property.features.slice(0, 3).map((feature, index) => (
                  <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                    {feature}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-gray-700 text-sm ml-1">{property.rating}</span>
                  <span className="text-gray-500 text-sm ml-1">({property.reviews})</span>
                </div>
                <Link
                  to={`/properties/${property.id}`}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };
  
  return (
    <DashboardLayout>
      <div className="pb-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Properties Near You</h1>
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleViewMode}
              className={`px-3 py-2 rounded-md ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={toggleViewMode}
              className={`px-3 py-2 rounded-md ${viewMode === 'map' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12 1.586l-4 4v12.828l4-4V1.586zM3.707 3.293A1 1 0 002 4v10a1 1 0 00.293.707L6 18.414V5.586L3.707 3.293zM17.707 5.293L14 1.586v12.828l2.293 2.293A1 1 0 0018 16V6a1 1 0 00-.293-.707z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Location Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <div>
            <p className="text-blue-800 font-medium">Showing properties near New York City</p>
            <p className="text-blue-600 text-sm">Within 10 miles of your location</p>
          </div>
        </div>
        
        {/* Content */}
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-700 p-4 rounded-lg">
            {error}
          </div>
        ) : nearbyProperties.length === 0 ? (
          <div className="bg-gray-50 p-8 rounded-lg text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found nearby</h3>
            <p className="text-gray-600 mb-4">Try expanding your search radius or exploring other areas.</p>
            <Link
              to="/explore"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Explore All Properties
            </Link>
          </div>
        ) : (
          viewMode === 'grid' ? renderGridView() : renderMapView()
        )}
      </div>
    </DashboardLayout>
  );
};

export default NearYou;