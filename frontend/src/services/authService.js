import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const authService = {
  // Register a new user
  register: async (userData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/register`, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Registration failed';
    }
  },

  // Login user
  login: async (credentials) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, credentials);
      const { userId, username } = response.data;

      // Store user data in localStorage
      localStorage.setItem('loggedInUser', JSON.stringify({ userId, username }));

      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Login failed';
    }
  },

  // Get user profile
  getUserProfile: async (username) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/users/${username}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.error || 'Failed to fetch user profile';
    }
  },

  // Check if user is logged in
  isLoggedIn: () => {
    return localStorage.getItem('loggedInUser') !== null;
  },

  // Get logged in user data
  getLoggedInUser: () => {
    const user = localStorage.getItem('loggedInUser');
    return user ? JSON.parse(user) : null;
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('loggedInUser');
  }
};

export default authService;
