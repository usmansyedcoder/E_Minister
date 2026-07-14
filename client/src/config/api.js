// Determine the API URL based on environment
const API_BASE_URL = import.meta.env.PROD
  ? "/api" // Use relative path for production (your own server)
  : "/api"; // Development - uses Vite proxy

export default API_BASE_URL;