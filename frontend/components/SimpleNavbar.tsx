import React from 'react';
import Link from 'next/link';

const SimpleNavbar: React.FC = () => {
  return (
    <nav style={{ backgroundColor: '#ffffff', padding: '1rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937', textDecoration: 'none' }}>
          MyShop
        </Link>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <input 
            type="text" 
            placeholder="Search products..." 
            style={{ 
              padding: '0.5rem 1rem', 
              border: '1px solid #ccc', 
              borderRadius: '4px',
              width: '300px'
            }} 
          />
          <Link 
            href="/seller" 
            style={{ 
              backgroundColor: '#2563eb', 
              color: 'white', 
              padding: '0.75rem 1.5rem', 
              borderRadius: '6px', 
              textDecoration: 'none' 
            }}
          >
            Become a Seller
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default SimpleNavbar;
