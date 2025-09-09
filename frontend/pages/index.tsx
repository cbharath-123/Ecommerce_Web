import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Navbar from '../components/NavbarFixed';
import ProductCard from '../components/ProductCard';
import { getProducts, Product } from '../lib/api';

const HomePage: React.FC = () => {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProductsData = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedProducts = await getProducts();
      setProducts(fetchedProducts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductsData();
  }, []);

  // Re-fetch products when returning from seller page or when query changes
  useEffect(() => {
    if (router.query.refresh === 'true') {
      fetchProductsData();
      // Clean up the query parameter
      router.replace('/', undefined, { shallow: true });
    }
  }, [router.query.refresh]);

  // Listen to route changes to re-fetch products
  useEffect(() => {
    const handleRouteChange = (url: string) => {
      // Re-fetch when coming back to home page from any other page
      if (url === '/' && router.asPath !== '/') {
        fetchProductsData();
      }
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router]);

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f9fafb'
    },
    main: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2rem 1rem'
    },
    hero: {
      textAlign: 'center' as const,
      marginBottom: '3rem'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: '700',
      color: '#111827',
      marginBottom: '1rem'
    },
    subtitle: {
      fontSize: '1.125rem',
      color: '#6b7280',
      maxWidth: '600px',
      margin: '0 auto'
    },
    loadingContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '4rem 0',
      flexDirection: 'column' as const
    },
    loadingSpinner: {
      width: '3rem',
      height: '3rem',
      border: '3px solid #e5e7eb',
      borderTop: '3px solid #2563eb',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    },
    loadingText: {
      marginTop: '1rem',
      fontSize: '1.125rem',
      color: '#6b7280'
    },
    errorContainer: {
      backgroundColor: '#fef2f2',
      border: '1px solid #fecaca',
      borderRadius: '0.5rem',
      padding: '2rem',
      textAlign: 'center' as const,
      margin: '2rem 0'
    },
    errorTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: '#dc2626',
      marginBottom: '1rem'
    },
    errorMessage: {
      color: '#7f1d1d',
      marginBottom: '1.5rem'
    },
    retryButton: {
      backgroundColor: '#2563eb',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '0.375rem',
      cursor: 'pointer',
      fontSize: '1rem',
      fontWeight: '500',
      transition: 'background-color 0.2s'
    },
    productsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '1.5rem',
      marginTop: '2rem'
    },
    emptyState: {
      textAlign: 'center' as const,
      padding: '4rem 2rem',
      backgroundColor: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      margin: '2rem 0'
    },
    emptyIcon: {
      fontSize: '4rem',
      marginBottom: '1rem'
    },
    emptyTitle: {
      fontSize: '1.5rem',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '1rem'
    },
    emptyMessage: {
      fontSize: '1rem',
      color: '#6b7280',
      marginBottom: '2rem',
      maxWidth: '400px',
      margin: '0 auto 2rem'
    },
    becomeSellerButton: {
      backgroundColor: '#059669',
      color: 'white',
      padding: '0.75rem 1.5rem',
      borderRadius: '0.375rem',
      textDecoration: 'none',
      fontSize: '1rem',
      fontWeight: '500',
      display: 'inline-block',
      transition: 'background-color 0.2s'
    }
  };

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    // Re-fetch products
    const fetchProducts = async () => {
      try {
        const fetchedProducts = await getProducts();
        setProducts(fetchedProducts);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  };

  return (
    <>
      <Head>
        <title>MyShop - Your One-Stop E-commerce Store</title>
        <meta name="description" content="Discover amazing products from sellers around the world. Shop quality items at great prices." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="MyShop - Your One-Stop E-commerce Store" />
        <meta property="og:description" content="Discover amazing products from sellers around the world" />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div style={styles.container}>
        <Navbar />
        
        <main style={styles.main}>
          <div style={styles.hero}>
            <h1 style={styles.title}>
              Welcome to MyShop
            </h1>
            <p style={styles.subtitle}>
              Discover amazing products from sellers around the world. 
              Quality items at great prices, delivered to your door.
            </p>
          </div>

          {loading && (
            <div style={styles.loadingContainer}>
              <div style={styles.loadingSpinner}></div>
              <p style={styles.loadingText}>Loading products...</p>
            </div>
          )}

          {error && (
            <div style={styles.errorContainer}>
              <h2 style={styles.errorTitle}>Oops! Something went wrong</h2>
              <p style={styles.errorMessage}>{error}</p>
              <button
                onClick={handleRetry}
                style={styles.retryButton}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#1d4ed8';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#2563eb';
                }}
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>🛒</div>
              <h2 style={styles.emptyTitle}>No products available yet</h2>
              <p style={styles.emptyMessage}>
                Be the first to add products to our marketplace! 
                Start selling and help build our community of amazing products.
              </p>
              <Link
                href="/seller"
                style={styles.becomeSellerButton}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#047857';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#059669';
                }}
              >
                Become a Seller
              </Link>
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <div style={styles.productsGrid}>
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  description={product.description}
                  imageUrl={product.imageUrl}
                  createdAt={product.createdAt}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @media (max-width: 768px) {
          .productsGrid {
            grid-template-columns: 1fr;
          }
        }
        
        @media (min-width: 769px) and (max-width: 1024px) {
          .productsGrid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (min-width: 1025px) {
          .productsGrid {
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          }
        }
      `}</style>
    </>
  );
};

export default HomePage;
