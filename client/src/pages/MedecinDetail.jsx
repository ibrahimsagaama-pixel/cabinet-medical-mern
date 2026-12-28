import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function MedecinDetail() {
  const { id } = useParams(); // l'id écrit dans l'URL /medecins/:id
  const [medecin, setMedecin] = useState(null);
  const user = useSelector((state) => state.auth.user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMedecin() {
      try {
        const res = await api.get(`/medecins/${id}`);
        setMedecin(res.data);
      } catch (err) {
        setMedecin(null);
      } finally {
        setLoading(false);
      }
    }
    fetchMedecin();
  }, [id]);

  if (loading) return <p>Chargement...</p>;
  if (!medecin) return <p>Médecin introuvable. <Link to="/medecins">Retour à la liste</Link></p>;

  return (
    <div>
      <Link to="/medecins">Retour à la liste</Link>
      <h1>{medecin.nom}</h1>
      <span className="badge">{medecin.specialite}</span>
      <p>Téléphone : {medecin.telephone}</p>

      <h2>Services proposés</h2>
      <ul>
        {medecin.services.map((s) => (
          <li key={s._id}>{s.nom} - {s.prix} DT</li>
        ))}
      </ul>

      {/* L'admin gère les rendez-vous, il n'en réserve pas pour lui */}
      {user?.role !== 'admin' && (
        <Link to={`/medecins/${id}/reserver`} className="btn">Prendre rendez-vous</Link>
      )}
    </div>
  );
}
