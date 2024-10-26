import axios from 'axios';

export const axiosInstanceAuth = axios.create();

axiosInstanceAuth.interceptors.request.use(
  (config) => {
    const token = config.headers['Authorization'];
    if (token) {
      config.headers['Authorization'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);
