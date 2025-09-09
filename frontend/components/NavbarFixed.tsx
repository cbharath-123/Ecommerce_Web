import React, { useState, useEffect } from 'react';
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
  
  // Product search state
  const [searchQuery, setSearchQuery] = useState('');
  const [productSearchResults, setProductSearchResults] = useState<any[]>([]);
  const [showProductSearch, setShowProductSearch] = useState(false);

  const searchProducts = async (query: string) => {
    if (!query.trim()) {
      setProductSearchResults([]);
      return;
    }

    try {
      const response = await fetch(`http://localhost:5001/products/search?q=${encodeURIComponent(query)}`);
      
      if (!response.ok) {
        throw new Error('Failed to search products');
      }

      const data = await response.json();
      setProductSearchResults(data.products || []);
    } catch (error) {
      console.error('Error searching products:', error);
      setProductSearchResults([]);
    }
  };

  const handleProductSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowProductSearch(value.length > 0);
  };

  const handleProductSelect = (product: any) => {
    window.location.href = `/product/${product.id}`;
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  // Debounced search effect for products
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.trim()) {
        searchProducts(searchQuery);
      } else {
        setProductSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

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
    centerSection: {
      flex: 1,
      maxWidth: '600px',
      margin: '0 2rem',
      position: 'relative' as const
    },
    rightSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem'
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
    searchContainer: {
      position: 'relative' as const,
      width: '100%'
    },
    searchForm: {
      position: 'relative' as const,
      width: '100%'
    },
    searchInput: {
      width: '100%',
      padding: '12px 48px 12px 16px',
      border: '2px solid #e5e7eb',
      borderRadius: '8px',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box' as const,
      transition: 'border-color 0.2s',
    },
    searchInputFocused: {
      borderColor: '#2563eb'
    },
    searchButton: {
      position: 'absolute' as const,
      right: '8px',
      top: '50%',
      transform: 'translateY(-50%)',
      backgroundColor: '#2563eb',
      border: 'none',
      borderRadius: '6px',
      padding: '8px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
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
    productSearchResults: {
      position: 'absolute' as const,
      top: '100%',
      left: 0,
      right: 0,
      backgroundColor: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      maxHeight: '300px',
      overflowY: 'auto' as const,
      zIndex: 1000,
      marginTop: '4px'
    },
    productResultItem: {
      padding: '12px 16px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      borderBottom: '1px solid #f3f4f6',
      transition: 'background-color 0.2s'
    },
    productImage: {
      width: '40px',
      height: '40px',
      borderRadius: '4px',
      objectFit: 'cover' as const,
      backgroundColor: '#f3f4f6'
    },
    productInfo: {
      flex: 1
    },
    productName: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#111827',
      marginBottom: '2px'
    },
    productPrice: {
      fontSize: '12px',
      color: '#2563eb',
      fontWeight: '600'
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
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              📍 Select Location
            </button>
          </div>
        </div>

        <div style={styles.centerSection}>
          <div style={styles.searchContainer}>
            <form onSubmit={handleSearchSubmit} style={styles.searchForm}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={handleProductSearchChange}
                style={{
                  ...styles.searchInput,
                  ...(searchQuery ? styles.searchInputFocused : {})
                }}
                onFocus={() => setShowProductSearch(searchQuery.length > 0)}
              />
              <button type="submit" style={styles.searchButton}>
                🔍
              </button>
            </form>
            
            {showProductSearch && productSearchResults.length > 0 && (
              <div style={styles.productSearchResults}>
                {productSearchResults.slice(0, 5).map((product, index) => (
                  <div
                    key={product.id || index}
                    onClick={() => handleProductSelect(product)}
                    style={styles.productResultItem}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f9fafb';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'white';
                    }}
                  >
                    <img 
                      src={product.image || product.imageUrl || '/placeholder-product.jpg'} 
                      alt={product.name}
                      style={styles.productImage}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/placeholder-product.jpg';
                      }}
                    />
                    <div style={styles.productInfo}>
                      <div style={styles.productName}>{product.name}</div>
                      <div style={styles.productPrice}>${product.price}</div>
                    </div>
                  </div>
                ))}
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
