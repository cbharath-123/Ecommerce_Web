import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import { addProduct, ProductInput } from '../lib/api';

interface FormData {
  name: string;
  price: string;
  description: string;
  imageUrl: string;
}

interface FormErrors {
  name?: string;
  price?: string;
  general?: string;
}

const SellerPage: React.FC = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    price: '',
    description: '',
    imageUrl: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validate name
    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    // Validate price
    const price = parseFloat(formData.price);
    if (!formData.price.trim()) {
      newErrors.price = 'Price is required';
    } else if (isNaN(price) || price <= 0) {
      newErrors.price = 'Price must be a valid number greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear errors when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const productData: ProductInput = {
        name: formData.name.trim(),
        price: parseFloat(formData.price),
        description: formData.description.trim() || undefined,
        imageUrl: formData.imageUrl.trim() || undefined
      };

      await addProduct(productData);
      setSubmitSuccess(true);
      
      // Redirect to home page with refresh parameter after 2 seconds
      setTimeout(() => {
        router.push('/?refresh=true');
      }, 2000);

    } catch (error) {
      setErrors({
        general: error instanceof Error ? error.message : 'Failed to add product'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f9fafb'
    },
    main: {
      maxWidth: '600px',
      margin: '0 auto',
      padding: '2rem 1rem'
    },
    header: {
      textAlign: 'center' as const,
      marginBottom: '2rem'
    },
    title: {
      fontSize: '2rem',
      fontWeight: '700',
      color: '#111827',
      marginBottom: '0.5rem'
    },
    subtitle: {
      fontSize: '1rem',
      color: '#6b7280'
    },
    formContainer: {
      backgroundColor: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      padding: '2rem'
    },
    form: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '1.5rem'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column' as const
    },
    label: {
      fontSize: '0.875rem',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '0.5rem'
    },
    required: {
      color: '#dc2626'
    },
    input: {
      padding: '0.75rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.375rem',
      fontSize: '1rem',
      transition: 'border-color 0.2s, box-shadow 0.2s'
    },
    inputFocus: {
      outline: 'none',
      borderColor: '#2563eb',
      boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.1)'
    },
    inputError: {
      borderColor: '#dc2626'
    },
    textarea: {
      padding: '0.75rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.375rem',
      fontSize: '1rem',
      resize: 'vertical' as const,
      minHeight: '100px',
      fontFamily: 'inherit'
    },
    errorMessage: {
      fontSize: '0.875rem',
      color: '#dc2626',
      marginTop: '0.25rem'
    },
    generalError: {
      backgroundColor: '#fef2f2',
      border: '1px solid #fecaca',
      borderRadius: '0.375rem',
      padding: '0.75rem',
      color: '#dc2626',
      fontSize: '0.875rem'
    },
    successMessage: {
      backgroundColor: '#f0fdf4',
      border: '1px solid #bbf7d0',
      borderRadius: '0.375rem',
      padding: '1rem',
      color: '#166534',
      textAlign: 'center' as const,
      marginBottom: '1rem'
    },
    successIcon: {
      fontSize: '2rem',
      marginBottom: '0.5rem'
    },
    submitButton: {
      backgroundColor: '#2563eb',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '0.375rem',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem'
    },
    submitButtonDisabled: {
      backgroundColor: '#9ca3af',
      cursor: 'not-allowed'
    },
    spinner: {
      width: '1rem',
      height: '1rem',
      border: '2px solid transparent',
      borderTop: '2px solid currentColor',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    },
    backLink: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: '#2563eb',
      textDecoration: 'none',
      fontSize: '0.875rem',
      marginBottom: '1rem',
      transition: 'color 0.2s'
    }
  };

  if (submitSuccess) {
    return (
      <>
        <Head>
          <title>Success - Product Added | MyShop</title>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>

        <div style={styles.container}>
          <Navbar />
          <main style={styles.main}>
            <div style={styles.successMessage}>
              <div style={styles.successIcon}>🎉</div>
              <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem', fontWeight: '600' }}>
                Product Added Successfully!
              </h2>
              <p style={{ margin: 0, fontSize: '0.875rem' }}>
                Redirecting you to the homepage...
              </p>
            </div>
          </main>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Become a Seller - Add Your Product | MyShop</title>
        <meta name="description" content="Join our marketplace and start selling your products to customers worldwide." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div style={styles.container}>
        <Navbar />
        
        <main style={styles.main}>
          <Link href="/" style={styles.backLink}>
            ← Back to Home
          </Link>

          <div style={styles.header}>
            <h1 style={styles.title}>Become a Seller</h1>
            <p style={styles.subtitle}>
              Add your product to our marketplace and reach thousands of customers
            </p>
          </div>

          <div style={styles.formContainer}>
            {errors.general && (
              <div style={styles.generalError}>
                {errors.general}
              </div>
            )}

            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label htmlFor="name" style={styles.label}>
                  Product Name <span style={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter product name"
                  style={{
                    ...styles.input,
                    ...(errors.name ? styles.inputError : {})
                  }}
                  onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                  onBlur={(e) => {
                    e.target.style.borderColor = errors.name ? '#dc2626' : '#d1d5db';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                {errors.name && (
                  <span style={styles.errorMessage}>{errors.name}</span>
                )}
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="price" style={styles.label}>
                  Price (USD) <span style={styles.required}>*</span>
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  style={{
                    ...styles.input,
                    ...(errors.price ? styles.inputError : {})
                  }}
                  onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                  onBlur={(e) => {
                    e.target.style.borderColor = errors.price ? '#dc2626' : '#d1d5db';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                {errors.price && (
                  <span style={styles.errorMessage}>{errors.price}</span>
                )}
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="description" style={styles.label}>
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your product (optional)"
                  style={styles.textarea}
                  onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#d1d5db';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div style={styles.formGroup}>
                <label htmlFor="imageUrl" style={styles.label}>
                  Image URL
                </label>
                <input
                  type="url"
                  id="imageUrl"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg (optional)"
                  style={styles.input}
                  onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#d1d5db';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  ...styles.submitButton,
                  ...(isSubmitting ? styles.submitButtonDisabled : {})
                }}
                onMouseEnter={(e) => {
                  if (!isSubmitting) {
                    e.currentTarget.style.backgroundColor = '#1d4ed8';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSubmitting) {
                    e.currentTarget.style.backgroundColor = '#2563eb';
                  }
                }}
              >
                {isSubmitting && <div style={styles.spinner}></div>}
                {isSubmitting ? 'Adding Product...' : 'Add Product'}
              </button>
            </form>
          </div>
        </main>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
};

export default SellerPage;
