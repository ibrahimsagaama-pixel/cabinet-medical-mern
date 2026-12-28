import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import api from '../../services/api';
import { showToast } from '../../redux/uiSlice';
import RendezVousCard from '../../components/RendezVousCard';

const FILTRES = ['tous', 'en attente', 'confirmé', 'terminé', 'annulé'];

export default function AdminRendezVous() {
  const [rdvs, setRdvs] = useState([]);
  const [filtre, setFiltre] = useState('tous');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [idATerminer, setIdATerminer] = useState(null); // rendez-vous dont on écrit le compte-rendu
  const [compteRendu, setCompteRendu] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchRdvs() {
      try {
        const res = await api.get('/rendezvous');
        setRdvs(res.data);
      } catch (err) {
        setError('Impossible de charger les rendez-vous.');
      } finally {
        setLoading(false);
      }
    }
    fetchRdvs();
  }, []);

  const changerStatut = async (id, statut) => {
    try {
      await api.put(`/rendezvous/${id}/statut`, { statut });
      setRdvs(rdvs.map((r) => (r._id === id ? { ...r, statut } : r)));
      dispatch(showToast({ message: `Rendez-vous ${statut}` }));
    } catch (err) {
      dispatch(showToast({ message: err.response?.data?.message || 'Erreur', type: 'echec' }));
    }
  };

  // Bouton Terminer : on ouvre la zone de texte dans la carte
  const ouvrirCompteRendu = (id) => {
    setIdATerminer(id);
    setCompteRendu('');
  };

  const handleTerminer = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/rendezvous/${idATerminer}/statut`, { statut: 'terminé', compteRendu });
      setRdvs(rdvs.map((r) => (r._id === idATerminer ? { ...r, statut: 'terminé', compteRendu } : r)));
      setIdATerminer(null);
      dispatch(showToast({ message: 'Consultation terminée' }));
    } catch (err) {
      dispatch(showToast({ message: err.response?.data?.message || 'Erreur', type: 'echec' }));
    }
  };

  const handleSupprimer = async (id) => {
    if (!window.confirm('Supprimer définitivement ce rendez-vous ?')) return;
    try {
      await api.delete(`/rendezvous/${id}`);
      setRdvs(rdvs.filter((r) => r._id !== id));
      dispatch(showToast({ message: 'Rendez-vous supprimé' }));
    } catch (err) {
      dispatch(showToast({ message: err.response?.data?.message || 'Erreur', type: 'echec' }));
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (error) return <p className="erreur">{error}</p>;

  const rdvsAffiches = filtre === 'tous' ? rdvs : rdvs.filter((r) => r.statut === filtre);

  return (
    <div>
      <h1>Rendez-vous ({rdvsAffiches.length})</h1>
      <div className="filtres">
        {FILTRES.map((f) => (
          <button key={f} className={f === filtre ? 'btn' : 'btn btn-gris'} onClick={() => setFiltre(f)}>
            {f}
          </button>
        ))}
      </div>
      {rdvsAffiches.length === 0 && <p>Aucun rendez-vous.</p>}
      <div className="grille">
        {rdvsAffiches.map((rdv) => (
          <RendezVousCard key={rdv._id} rdv={rdv}>
            {rdv.statut === 'en attente' && (
              <button className="btn" onClick={() => changerStatut(rdv._id, 'confirmé')}>Confirmer</button>
            )}
            {rdv.statut === 'confirmé' && idATerminer !== rdv._id && (
              <button className="btn" onClick={() => ouvrirCompteRendu(rdv._id)}>Terminer</button>
            )}
            {rdv.statut === 'confirmé' && idATerminer === rdv._id && (
              <form className="form-compte-rendu" onSubmit={handleTerminer}>
                <label htmlFor="compteRendu">Compte-rendu</label>
                <textarea id="compteRendu" value={compteRendu} onChange={(e) => setCompteRendu(e.target.value)} maxLength="500" required />
                <button type="submit" className="btn">Enregistrer</button>
              </form>
            )}
            {(rdv.statut === 'en attente' || rdv.statut === 'confirmé') && (
              <button className="btn btn-gris" onClick={() => changerStatut(rdv._id, 'annulé')}>Annuler le rendez-vous</button>
            )}
            <button className="btn btn-danger" onClick={() => handleSupprimer(rdv._id)}>Supprimer</button>
          </RendezVousCard>
        ))}
      </div>
    </div>
  );
}
