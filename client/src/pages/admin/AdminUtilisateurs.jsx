import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import api from '../../services/api';
import { showToast } from '../../redux/uiSlice';

export default function AdminUtilisateurs() {
  const [users, setUsers] = useState([]);
  const [dossier, setDossier] = useState(null); // le dossier ouvert
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const adminConnecte = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await api.get('/users');
        setUsers(res.data);
      } catch (err) {
        setError('Impossible de charger les utilisateurs.');
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  const voirDossier = async (id) => {
    try {
      const res = await api.get(`/dossiers/patient/${id}`);
      setDossier(res.data);
    } catch (err) {
      dispatch(showToast({ message: err.response?.data?.message || 'Erreur', type: 'echec' }));
    }
  };

  const changerRole = async (id, role) => {
    if (!window.confirm(`Donner le rôle "${role}" à cet utilisateur ?`)) return;
    try {
      const res = await api.put(`/users/${id}/role`, { role });
      setUsers(users.map((u) => (u._id === id ? res.data : u)));
      dispatch(showToast({ message: 'Rôle modifié' }));
    } catch (err) {
      dispatch(showToast({ message: err.response?.data?.message || 'Erreur', type: 'echec' }));
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (error) return <p className="erreur">{error}</p>;

  return (
    <div>
      <h1>Utilisateurs</h1>

      {dossier && (
        <div className="card">
          <h3>Dossier de {dossier.patient.nom}</h3>
          <p>Téléphone : {dossier.telephone || 'non renseigné'}</p>
          <p>Date de naissance : {dossier.dateNaissance || 'non renseignée'}</p>
          <p>Groupe sanguin : {dossier.groupeSanguin || 'non renseigné'}</p>
          <p>Allergies : {dossier.allergies || 'non renseignées'}</p>
          <button className="btn btn-gris" onClick={() => setDossier(null)}>Fermer</button>
        </div>
      )}

      <table>
        <thead>
          <tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.nom}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td className="actions">
                <button className="btn btn-gris" onClick={() => voirDossier(u._id)}>Voir dossier</button>
                {u._id !== adminConnecte.id && (
                  <button className="btn" onClick={() => changerRole(u._id, u.role === 'admin' ? 'user' : 'admin')}>
                    {u.role === 'admin' ? 'Retirer admin' : 'Rendre admin'}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
