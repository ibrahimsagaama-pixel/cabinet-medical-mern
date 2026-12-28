import React, { useState, useEffect } from 'react';
import api from '../services/api';
import MedecinCard from '../components/MedecinCard';

export default function Medecins() {
  const [medecins, setMedecins] = useState([]);
  const [services, setServices] = useState([]);
  const [serviceChoisi, setServiceChoisi] = useState('');
  const [recherche, setRecherche] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Une seule fois : la liste des services pour remplir le <select>
  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await api.get('/services');
        setServices(res.data);
      } catch (err) {
        setError('Impossible de contacter le serveur.');
      }
    }
    fetchServices();
  }, []);

  // Au début, puis à chaque changement de serviceChoisi : filtre fait par le SERVEUR
  useEffect(() => {
    async function fetchMedecins() {
      try {
        const url = serviceChoisi ? `/medecins?service=${serviceChoisi}` : '/medecins';
        const res = await api.get(url);
        setMedecins(res.data);
      } catch (err) {
        setError('Impossible de contacter le serveur.');
      } finally {
        setLoading(false);
      }
    }
    fetchMedecins();
  }, [serviceChoisi]);

  // Recherche par nom : filtre fait dans le NAVIGATEUR, sans nouvelle requête
  const medecinsAffiches = medecins.filter((m) =>
    m.nom.toLowerCase().includes(recherche.toLowerCase())
  );

  if (loading) return <p>Chargement...</p>;
  if (error) return <p className="erreur">{error}</p>;

  return (
    <div>
      <h1>Nos médecins ({medecinsAffiches.length})</h1>
      <div className="filtres">
        <input
          type="text"
          placeholder="Rechercher par nom"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <select value={serviceChoisi} onChange={(e) => setServiceChoisi(e.target.value)}>
          <option value="">Tous les services</option>
          {services.map((s) => (
            <option key={s._id} value={s._id}>{s.nom}</option>
          ))}
        </select>
      </div>
      {medecinsAffiches.length === 0 && <p>Aucun médecin trouvé.</p>}
      <div className="grille">
        {medecinsAffiches.map((m) => (
          <MedecinCard key={m._id} medecin={m} />
        ))}
      </div>
    </div>
  );
}
