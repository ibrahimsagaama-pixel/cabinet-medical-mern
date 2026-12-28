import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// Avant chaque requête : on ajoute le token s'il existe
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Après chaque réponse : si le serveur répond 401 (token expiré), on déconnecte.
// ProtectedRoute redirige alors tout seul vers /login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      store.dispatch(logout());
    }
    return Promise.reject(error); // l'erreur continue vers le catch de la page
  }
);

export default api;
