import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5220/api',
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    console.log('Token inviato:', token); // ? aggiungi questa riga per debug
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export default API;