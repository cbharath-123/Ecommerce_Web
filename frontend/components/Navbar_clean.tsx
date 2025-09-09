import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

interface LocationState {
  address: string;
  loading: boolean;
  error: string | null;
}

const Navbar: React.FC = () => {
  const [location, setLocation] = useState<LocationState>({
    address: '',
    loading: false,
    error: null
  });
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [manualLocation, setManualLocation] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getCurrentLocation = async () => {
    setLocation({ address: '', loading: true, error: null });

    if (!navigator.geolocation) {
      setLocation({ 
        address: '', 
        loading: false, 
        error: 'Geolocation not supported' 
      });
      setShowLocationModal(true);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const address = await reverseGeocode(latitude, longitude);
          setLocation({ 
            address: truncateAddress(address), 
            loading: false, 
            error: null 
          });
          setShowLocationModal(false);
        } catch (error) {
          setLocation({ 
            address: '', 
            loading: false, 
            error: 'Failed to get address' 
          });
          setShowLocationModal(true);
        }
      },
      (error) => {
        setLocation({ 
          address: '', 
          loading: false, 
          error: 'Location access denied' 
        });
        setShowLocationModal(true);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const reverseGeocode = async (lat: number, lng: number): Promise<string> => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    
    if (!apiKey) {
      console.error('Google Maps API key not configured');
      return 'Location unavailable';
    }

    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}`
      );

      if (!response.ok) {
        throw new Error('Failed to reverse geocode');
      }

      const data = await response.json();

      if (data.status === 'OK' && data.results && data.results.length > 0) {
        return data.results[0].formatted_address;
      } else {
        throw new Error('No address found');
      }
    } catch (error) {
      console.error('Error reverse geocoding:', error);
      throw error;
    }
  };

  const searchPlaces = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    
    if (!apiKey) {
      console.error('Google Maps API key not configured');
      return;
    }

    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(query)}&key=${apiKey}`
      );

      if (!response.ok) {
        throw new Error('Failed to search places');
      }

      const data = await response.json();

      if (data.status === 'OK') {
        setSearchResults(data.predictions || []);
      } else {
        setSearchResults([]);
      }
    } catch (error) {
      console.error('Error searching places:', error);
      setSearchResults([]);
    }
  };

  const truncateAddress = (address: string, maxLength: number = 30): string => {
    if (address.length <= maxLength) return address;
    return address.substring(0, maxLength) + '...';
  };

  const handleCurrentLocationClick = () => {
    getCurrentLocation();
  };

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setManualLocation(value);
    searchPlaces(value);
  };

  const handleManualLocationSubmit = (address: string) => {
    if (address.trim()) {
      setLocation({
        address: truncateAddress(address.trim()),
        loading: false,
        error: null
      });
      setShowLocationModal(false);
      setManualLocation('');
    }
  };

  const handlePlaceSelect = (place: any) => {
    handleManualLocationSubmit(place.description);
  };

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (manualLocation.trim()) {
        searchPlaces(manualLocation);
      } else {
        setSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [manualLocation]);

  const styles = {
    navbar: {
      backgroundColor: '#ffffff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      padding: '1rem 0',
      position: 'sticky' as const,
      top: 0,
      zIndex: 1000,
    },
    container: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1rem'
    },
    leftSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '24px'
    },
    logo: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#1f2937',
      textDecoration: 'none'
    },
    deliverToText: {
      fontSize: '0.75rem',
      color: '#6b7280',
      fontWeight: '400',
      marginBottom: '2px'
    },
    rightSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem'
    },
    locationContainer: {
      position: 'relative' as const,
      display: 'flex',
      flexDirection: 'column' as const,
    },
    locationButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.5rem 1rem',
      backgroundColor: 'transparent',
      border: '1px solid #e5e7eb',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '0.875rem',
      color: '#374151',
      transition: 'background-color 0.2s',
    },
    locationIcon: {
      width: '16px',
      height: '16px',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
    },
    sellerButton: {
      backgroundColor: '#2563eb',
      color: 'white',
      padding: '0.75rem 1.5rem',
      borderRadius: '6px',
      textDecoration: 'none',
      fontSize: '0.875rem',
      fontWeight: '500',
      transition: 'background-color 0.2s',
      border: 'none',
      cursor: 'pointer'
    },
    modalOverlay: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
    },
    modal: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      width: '90%',
      maxWidth: '500px',
      maxHeight: '80vh',
      overflow: 'auto',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    },
    modalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
    },
    modalTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: '#111827',
      margin: 0,
    },
    closeButton: {
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer',
      color: '#6b7280',
      padding: '0',
      width: '24px',
      height: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    modalContent: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '24px',
    },
    searchSection: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '12px',
    },
    sectionTitle: {
      fontSize: '1rem',
      fontWeight: '500',
      color: '#111827',
      margin: 0,
    },
    searchInputContainer: {
      position: 'relative' as const,
    },
    searchIcon: {
      position: 'absolute' as const,
      left: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      width: '16px',
      height: '16px',
      fill: 'none',
      stroke: '#9ca3af',
      strokeWidth: 2,
    },
    searchInput: {
      width: '100%',
      padding: '12px 12px 12px 40px',
      border: '1px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box' as const,
    },
    searchResults: {
      backgroundColor: '#f9fafb',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      maxHeight: '200px',
      overflowY: 'auto' as const,
    },
    searchResultItem: {
      padding: '12px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      borderBottom: '1px solid #e5e7eb',
    },
    locationResultIcon: {
      width: '16px',
      height: '16px',
      fill: 'none',
      stroke: '#6b7280',
      strokeWidth: 2,
      flexShrink: 0,
    },
    placeName: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#111827',
    },
    placeDescription: {
      fontSize: '12px',
      color: '#6b7280',
      marginTop: '2px',
    },
    currentLocationSection: {
      borderTop: '1px solid #e5e7eb',
      paddingTop: '20px',
    },
    currentLocationButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px',
      backgroundColor: '#f3f4f6',
      borderRadius: '8px',
      cursor: 'pointer',
      border: 'none',
      width: '100%',
      textAlign: 'left' as const,
    },
    currentLocationIcon: {
      width: '20px',
      height: '20px',
      fill: 'none',
      stroke: '#2563eb',
      strokeWidth: 2,
      flexShrink: 0,
    },
    currentLocationTitle: {
      fontSize: '0.875rem',
      fontWeight: '500',
      color: '#111827'
    },
    currentLocationSubtitle: {
      fontSize: '0.75rem',
      color: '#6b7280',
      marginTop: '0.125rem'
    },
    errorMessage: {
      color: '#dc2626',
      fontSize: '0.875rem',
      marginTop: '0.5rem',
      padding: '0.5rem',
      backgroundColor: '#fee2e2',
      borderRadius: '0.375rem',
      border: '1px solid #fecaca'
    },
    loadingMessage: {
      color: '#6b7280',
      fontSize: '0.875rem',
      marginTop: '0.5rem',
      padding: '0.5rem',
      fontStyle: 'italic',
      textAlign: 'center' as const
    }
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <div style={styles.leftSection}>
          <Link href="/" style={styles.logo}>
            MyShop
          </Link>
          
          <div style={styles.locationContainer}>
            <div style={styles.deliverToText}>Deliver to You</div>
            <button
              onClick={() => setShowLocationModal(true)}
              style={styles.locationButton}
              disabled={location.loading}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <svg style={styles.locationIcon} viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 11-6 0 3 3 0 616 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                />
              </svg>
              
              {location.loading && <span>Loading...</span>}
              {location.address && <span>{location.address}</span>}
              {location.error && <span style={{ color: '#ef4444' }}>📍 Select Location</span>}
              {!location.loading && !location.address && !location.error && <span>Select Location</span>}
            </button>

            {showLocationModal && (
              <div style={styles.modalOverlay} onClick={() => setShowLocationModal(false)}>
                <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
                  <div style={styles.modalHeader}>
                    <h3 style={styles.modalTitle}>Your Location</h3>
                    <button 
                      onClick={() => setShowLocationModal(false)}
                      style={styles.closeButton}
                    >
                      ×
                    </button>
                  </div>
                  
                  <div style={styles.modalContent}>
                    <div style={styles.searchSection}>
                      <h4 style={styles.sectionTitle}>Search for a location</h4>
                      <div style={styles.searchInputContainer}>
                        <svg style={styles.searchIcon} viewBox="0 0 24 24">
                          <circle cx="11" cy="11" r="8"/>
                          <path d="m21 21-4.35-4.35"/>
                        </svg>
                        <input
                          type="text"
                          placeholder="Enter your location"
                          value={manualLocation}
                          onChange={handleSearchInputChange}
                          style={styles.searchInput}
                        />
                      </div>
                      
                      {error && (
                        <div style={styles.errorMessage}>
                          {error}
                        </div>
                      )}
                      
                      {isLoading && (
                        <div style={styles.loadingMessage}>
                          Searching locations...
                        </div>
                      )}
                      
                      {searchResults.length > 0 && (
                        <div style={styles.searchResults}>
                          {searchResults.slice(0, 5).map((place, index) => (
                            <div
                              key={place.place_id || index}
                              onClick={() => handlePlaceSelect(place)}
                              style={styles.searchResultItem}
                            >
                              <svg style={styles.locationResultIcon} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 616 0z"/>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/>
                              </svg>
                              <div>
                                <div style={styles.placeName}>{place.structured_formatting?.main_text || place.description}</div>
                                <div style={styles.placeDescription}>{place.structured_formatting?.secondary_text || ''}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div style={styles.currentLocationSection}>
                      <div 
                        onClick={handleCurrentLocationClick}
                        style={styles.currentLocationButton}
                      >
                        <svg style={styles.currentLocationIcon} viewBox="0 0 24 24">
                          <circle cx="11" cy="11" r="8"/>
                          <path d="m21 21-4.35-4.35"/>
                        </svg>
                        <div>
                          <div style={styles.currentLocationTitle}>Current Location</div>
                          <div style={styles.currentLocationSubtitle}>Enable your current location for better services</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div style={styles.rightSection}>
          <Link
            href="/seller"
            style={styles.sellerButton}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1d4ed8';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#2563eb';
            }}
          >
            Become a Seller
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
