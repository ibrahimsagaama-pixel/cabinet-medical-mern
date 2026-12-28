import React from 'react';

// Utilisé par le patient (MesRendezVous) et par l'admin (AdminRendezVous).
// children = les boutons, qui changent selon la page.
export default function RendezVousCard({ rdv, children }) {
  // "en attente" -> "en-attente" pour avoir un nom de classe CSS valide
  const classeStatut = rdv.statut.replace(' ', '-');

  // "2027-01-15" -> "15/01/2027"
  const dateAffichee = rdv.date.split('-').reverse().join('/');

  return (
    <div className="card">
      <span className={`badge ${classeStatut}`}>{rdv.statut}</span>
      <h3>{dateAffichee} à {rdv.heure}</h3>
      {rdv.patient.nom && <p>Patient : {rdv.patient.nom} ({rdv.patient.email})</p>}
      <p>Médecin : {rdv.medecin.nom} ({rdv.medecin.specialite})</p>
      <p>Service : {rdv.service.nom} - {rdv.service.prix} DT</p>
      {rdv.motif && <p>Motif : {rdv.motif}</p>}
      {rdv.compteRendu && <p className="compte-rendu">Compte-rendu : {rdv.compteRendu}</p>}
      <div className="actions">{children}</div>
    </div>
  );
}
