import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Accueil() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await api.get('/services');
        setServices(res.data);
      } catch (err) {
        setError('Impossible de charger les services.');
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, []);

  return (
    <div>
      <section className="accueil">
        <h1>Prenez votre rendez-vous médical en ligne</h1>
        <p>Choisissez un médecin, une date et une heure libre.</p>
        <Link to="/medecins" className="btn">Voir les médecins</Link>
      </section>

      <h2>Comment ça marche ?</h2>
      <ol>
        <li>Créez votre compte et connectez-vous.</li>
        <li>Choisissez un médecin et une heure libre.</li>
        <li>Suivez votre demande dans « Mes rendez-vous ».</li>
      </ol>

      <h2>Nos services</h2>
      {loading && <p>Chargement...</p>}
      {error && <p className="erreur">{error}</p>}
      <div className="grille">
        {services.map((service) => (
          <div key={service._id} className="card">
            <h3>{service.nom}</h3>
            <p>{service.description}</p>
            <strong>{service.prix} DT</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
