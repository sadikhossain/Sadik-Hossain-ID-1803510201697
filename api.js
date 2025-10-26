import axios from 'axios';

const api = axios.create({
  baseURL: 'https://puc.ac.bd:8016/api/Basic/get_all_programs', 
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwtToken'); 
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;