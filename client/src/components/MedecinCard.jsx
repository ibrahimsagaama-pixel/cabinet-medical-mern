import React from 'react';
import { Link } from 'react-router-dom';

// Reçoit un médecin en props et affiche sa carte
export default function MedecinCard({ medecin }) {
  return (
    <div className="card">
      <span className="badge">{medecin.specialite}</span>
      <h3>{medecin.nom}</h3>
      <p>Services : {medecin.services.map((s) => s.nom).join(', ')}</p>
      <Link to={`/medecins/${medecin._id}`}>Voir le détail</Link>
    </div>
  );
}
