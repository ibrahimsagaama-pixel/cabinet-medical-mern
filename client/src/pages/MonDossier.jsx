import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';

export default function MonDossier() {
  // Un seul état objet pour tout le formulaire
  const [form, setForm] = useState({
    telephone: '',
    dateNaissance: '',
    groupeSanguin: '',
    allergies: ''
  });
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchDossier() {
      try {
        const res = await api.get('/dossiers/me');
        const { telephone, dateNaissance, groupeSanguin, allergies } = res.data;
        setForm({ telephone, dateNaissance, groupeSanguin, allergies });
      } catch (err) {
        setErreur('Impossible de charger votre dossier.');
      } finally {
        setLoading(false);
      }
    }
    fetchDossier();
  }, []);

  // e.target.name vaut "telephone", "allergies"... : une seule fonction pour tous les champs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      await api.put('/dossiers/me', form);
      dispatch(showToast({ message: 'Dossier enregistré' }));
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur.');
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <form className="formulaire" onSubmit={handleSubmit}>
      <h1>Mon dossier</h1>
      {erreur && <p className="erreur">{erreur}</p>}

      <label htmlFor="telephone">Téléphone (8 chiffres)</label>
      <input id="telephone" name="telephone" value={form.telephone} onChange={handleChange} />

      <label htmlFor="dateNaissance">Date de naissance</label>
      <input id="dateNaissance" type="date" name="dateNaissance" value={form.dateNaissance} onChange={handleChange} />

      <label htmlFor="groupeSanguin">Groupe sanguin</label>
      <select id="groupeSanguin" name="groupeSanguin" value={form.groupeSanguin} onChange={handleChange}>
        <option value="">Non renseigné</option>
        {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>

      <label htmlFor="allergies">Allergies</label>
      <textarea id="allergies" name="allergies" value={form.allergies} onChange={handleChange} maxLength="200" />

      <button type="submit" className="btn">Enregistrer</button>
    </form>
  );
}
