import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000',
});

export const testConnection = async () => {
  try {
    const response = await API.get('/');
    return response.data;
  } catch (error) {
    console.error('Backend connection failed:', error);
    throw error;
  }
};

export default API;