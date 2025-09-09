module.exports = {
  reactStrictMode: true,
  images: {
    domains: ['example.com'], // Replace with your image domain
  },
  env: {
    API_URL: process.env.API_URL || 'http://localhost:5000/api', // Backend API URL
  },
};