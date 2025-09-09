import React from 'react';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  createdAt?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  description,
  imageUrl,
  createdAt
}) => {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const truncateDescription = (text: string, maxLength: number = 100): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const styles = {
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '0.5rem',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
      overflow: 'hidden',
      transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
      cursor: 'pointer',
      border: '1px solid #e5e7eb',
      display: 'flex',
      flexDirection: 'column' as const,
      height: '100%'
    },
    cardHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06)'
    },
    imageContainer: {
      position: 'relative' as const,
      width: '100%',
      height: '200px',
      backgroundColor: '#f9fafb',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover' as const
    },
    placeholder: {
      width: '64px',
      height: '64px',
      backgroundColor: '#e5e7eb',
      borderRadius: '0.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#6b7280',
      fontSize: '0.875rem'
    },
    content: {
      padding: '1rem',
      flex: '1',
      display: 'flex',
      flexDirection: 'column' as const
    },
    name: {
      fontSize: '1.125rem',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '0.5rem',
      lineHeight: '1.25'
    },
    price: {
      fontSize: '1.25rem',
      fontWeight: '700',
      color: '#059669',
      marginBottom: '0.5rem'
    },
    description: {
      fontSize: '0.875rem',
      color: '#6b7280',
      lineHeight: '1.4',
      marginBottom: '0.75rem',
      flex: '1'
    },
    timestamp: {
      fontSize: '0.75rem',
      color: '#9ca3af',
      fontStyle: 'italic'
    }
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    Object.assign(e.currentTarget.style, styles.cardHover);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = styles.card.boxShadow;
  };

  return (
    <article
      style={styles.card}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="article"
      aria-label={`Product: ${name}`}
    >
      <div style={styles.imageContainer}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`Image of ${name}`}
            style={styles.image}
            onError={(e) => {
              // Hide broken image and show placeholder
              e.currentTarget.style.display = 'none';
              const placeholder = e.currentTarget.nextElementSibling as HTMLElement;
              if (placeholder) {
                placeholder.style.display = 'flex';
              }
            }}
          />
        ) : (
          <div style={styles.placeholder} aria-label="No image available">
            📦
          </div>
        )}
        {/* Hidden placeholder for broken images */}
        {imageUrl && (
          <div style={{ ...styles.placeholder, display: 'none' }} aria-label="Image not available">
            📦
          </div>
        )}
      </div>

      <div style={styles.content}>
        <h3 style={styles.name}>
          {name}
        </h3>

        <div style={styles.price} aria-label={`Price: ${formatPrice(price)}`}>
          {formatPrice(price)}
        </div>

        {description && (
          <p style={styles.description}>
            {truncateDescription(description)}
          </p>
        )}

        {createdAt && (
          <time 
            style={styles.timestamp}
            dateTime={createdAt}
            aria-label={`Added on ${formatDate(createdAt)}`}
          >
            Added on {formatDate(createdAt)}
          </time>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
