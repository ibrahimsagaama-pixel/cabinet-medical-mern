import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // empêche le rechargement de la page
    try {
      setErreur('');
      const res = await api.post('/auth/login', { email, password });
      dispatch(loginSuccess({ token: res.data.token, user: res.data.user }));
      navigate(res.data.user.role === 'admin' ? '/admin' : '/medecins');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur.');
    }
  };

  return (
    <form className="formulaire" onSubmit={handleSubmit}>
      <h1>Connexion</h1>
      {erreur && <p className="erreur">{erreur}</p>}
      <label htmlFor="email">Email</label>
      <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <label htmlFor="password">Mot de passe</label>
      <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit" className="btn">Se connecter</button>
      <p>Pas encore de compte ? <Link to="/register">S'inscrire</Link></p>
    </form>
  );
}
