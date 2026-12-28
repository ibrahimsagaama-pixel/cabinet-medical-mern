import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import StatCard from '../../components/StatCard';

export default function TableauDeBord() {
  const [rdvs, setRdvs] = useState([]);
  const [medecins, setMedecins] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDonnees() {
      try {
        // Les trois requêtes partent en même temps
        const [resRdvs, resMedecins, resUsers] = await Promise.all([
          api.get('/rendezvous'),
          api.get('/medecins'),
          api.get('/users')
        ]);
        setRdvs(resRdvs.data);
        setMedecins(resMedecins.data);
        setUsers(resUsers.data);
      } catch (err) {
        setError('Impossible de charger le tableau de bord.');
      } finally {
        setLoading(false);
      }
    }
    fetchDonnees();
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p className="erreur">{error}</p>;

  const enAttente = rdvs.filter((r) => r.statut === 'en attente');
  const confirmes = rdvs.filter((r) => r.statut === 'confirmé');
  const patients = users.filter((u) => u.role === 'user');

  return (
    <div>
      <h1>Tableau de bord</h1>
      <div className="stats">
        <StatCard titre="À confirmer" valeur={enAttente.length} />
        <StatCard titre="Confirmés" valeur={confirmes.length} />
        <StatCard titre="Patients" valeur={patients.length} />
        <StatCard titre="Médecins" valeur={medecins.length} />
      </div>

      <h2>Demandes à confirmer</h2>
      {enAttente.length === 0 ? (
        <p>Aucune demande en attente.</p>
      ) : (
        <>
          <ul>
            {enAttente.map((r) => (
              <li key={r._id}>
                {r.date.split('-').reverse().join('/')} à {r.heure} : {r.patient.nom} avec {r.medecin.nom}
              </li>
            ))}
          </ul>
          <Link to="/admin/rendezvous" className="btn">Traiter les demandes</Link>
        </>
      )}
    </div>
  );
}
