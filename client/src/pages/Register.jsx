import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';

export default function Register() {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/auth/register', { nom, email, password });
      dispatch(showToast({ message: res.data.message }));
      navigate('/login');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur.');
    }
  };

  return (
    <form className="formulaire" onSubmit={handleSubmit}>
      <h1>Inscription</h1>
      {erreur && <p className="erreur">{erreur}</p>}
      <label htmlFor="nom">Nom complet</label>
      <input id="nom" type="text" value={nom} onChange={(e) => setNom(e.target.value)} required />
      <label htmlFor="email">Email</label>
      <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <label htmlFor="password">Mot de passe (6 caractères minimum)</label>
      <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit" className="btn">Créer mon compte</button>
      <p>Déjà inscrit ? <Link to="/login">Se connecter</Link></p>
    </form>
  );
}
