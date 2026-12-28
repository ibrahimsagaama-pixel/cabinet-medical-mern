import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';

// Les mêmes heures que dans server/src/models/rendezVousModel.js
const HEURES = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

export default function RendezVousCreate() {
  const { id } = useParams(); // id du médecin
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [medecin, setMedecin] = useState(null);
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [heure, setHeure] = useState('');
  const [motif, setMotif] = useState('');
  const [heuresPrises, setHeuresPrises] = useState([]);
  const [erreur, setErreur] = useState('');

  // Charger le médecin pour connaître ses services
  useEffect(() => {
    async function fetchMedecin() {
      try {
        const res = await api.get(`/medecins/${id}`);
        setMedecin(res.data);
      } catch (err) {
        setErreur('Médecin introuvable.');
      }
    }
    fetchMedecin();
  }, [id]);

  // À chaque changement de date : demander les heures déjà réservées
  useEffect(() => {
    if (!date) return;
    async function fetchHeures() {
      try {
        const res = await api.get(`/rendezvous/heures-prises?medecin=${id}&date=${date}`);
        setHeuresPrises(res.data);
      } catch (err) {
        setErreur('Impossible de charger les heures disponibles.');
      }
    }
    fetchHeures();
  }, [id, date]);

  const handleDateChange = (e) => {
    setDate(e.target.value);
    setHeure(''); // l'heure choisie n'est peut-être plus libre ce jour-là
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      await api.post('/rendezvous', { medecin: id, service, date, heure, motif });
      dispatch(showToast({ message: 'Rendez-vous enregistré' }));
      navigate('/mes-rendezvous');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur.');
    }
  };

  if (!medecin) return <p>{erreur || 'Chargement...'}</p>;

  return (
    <form className="formulaire" onSubmit={handleSubmit}>
      <h1>Rendez-vous avec {medecin.nom}</h1>
      {erreur && <p className="erreur">{erreur}</p>}

      <label htmlFor="service">Service</label>
      <select id="service" value={service} onChange={(e) => setService(e.target.value)} required>
        <option value="">Choisir un service</option>
        {medecin.services.map((s) => (
          <option key={s._id} value={s._id}>{s.nom} - {s.prix} DT</option>
        ))}
      </select>

      <label htmlFor="date">Date</label>
      <input id="date" type="date" value={date} onChange={handleDateChange} required />

      <label htmlFor="heure">Heure</label>
      <select id="heure" value={heure} onChange={(e) => setHeure(e.target.value)} disabled={!date} required>
        <option value="">Choisir une heure</option>
        {HEURES.map((h) => (
          <option key={h} value={h} disabled={heuresPrises.includes(h)}>
            {h} {heuresPrises.includes(h) ? '(réservée)' : ''}
          </option>
        ))}
      </select>

      <label htmlFor="motif">Motif (facultatif)</label>
      <textarea id="motif" value={motif} onChange={(e) => setMotif(e.target.value)} maxLength="200" />

      <button type="submit" className="btn">Confirmer</button>
    </form>
  );
}
