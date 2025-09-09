import dotenv from 'dotenv';
import app from './app';

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 5001;

// Start server
app.listen(PORT, () => {
  console.log(`🚀 E-commerce API server is running on port ${PORT}`);
  console.log(`🌐 CORS enabled for: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`📦 Products API: http://localhost:${PORT}/products`);
  
  // Database connection info (will be used when Prisma is set up)
  if (process.env.DATABASE_URL) {
    console.log(`🗃️  Database configured: ${process.env.DATABASE_URL.split('@')[1]?.split('/')[0] || 'Connected'}`);
  } else {
    console.log('⚠️  Warning: DATABASE_URL not configured');
  }
});
