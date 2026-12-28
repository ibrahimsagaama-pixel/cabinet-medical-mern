import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';
import RendezVousCard from '../components/RendezVousCard';

export default function MesRendezVous() {
  const [rdvs, setRdvs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchRdvs() {
      try {
        const res = await api.get('/rendezvous/mes-rendezvous');
        setRdvs(res.data);
      } catch (err) {
        setError('Impossible de charger vos rendez-vous.');
      } finally {
        setLoading(false);
      }
    }
    fetchRdvs();
  }, []);

  const handleAnnuler = async (id) => {
    if (!window.confirm('Annuler ce rendez-vous ?')) return;
    try {
      await api.put(`/rendezvous/${id}/annuler`);
      // On crée un NOUVEAU tableau avec le statut changé (immutabilité)
      setRdvs(rdvs.map((r) => (r._id === id ? { ...r, statut: 'annulé' } : r)));
      dispatch(showToast({ message: 'Rendez-vous annulé' }));
    } catch (err) {
      dispatch(showToast({ message: err.response?.data?.message || 'Erreur', type: 'echec' }));
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (error) return <p className="erreur">{error}</p>;

  // On sépare la liste en deux avec filter
  const aVenir = rdvs.filter((r) => r.statut === 'en attente' || r.statut === 'confirmé');
  const historique = rdvs.filter((r) => r.statut === 'terminé' || r.statut === 'annulé');

  return (
    <div>
      <h1>Mes rendez-vous</h1>

      <h2>À venir ({aVenir.length})</h2>
      {aVenir.length === 0 && (
        <p>Aucun rendez-vous à venir. <Link to="/medecins">Choisir un médecin</Link></p>
      )}
      <div className="grille">
        {aVenir.map((rdv) => (
          <RendezVousCard key={rdv._id} rdv={rdv}>
            <button className="btn btn-danger" onClick={() => handleAnnuler(rdv._id)}>Annuler</button>
          </RendezVousCard>
        ))}
      </div>

      <h2>Historique ({historique.length})</h2>
      {historique.length === 0 && <p>Votre historique est vide.</p>}
      <div className="grille">
        {historique.map((rdv) => (
          <RendezVousCard key={rdv._id} rdv={rdv} />
        ))}
      </div>
    </div>
  );
}
