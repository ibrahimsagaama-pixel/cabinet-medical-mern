import React from 'react';

// Reçoit un titre et un nombre en props
export default function StatCard({ titre, valeur }) {
  return (
    <div className="card stat">
      <span className="stat-valeur">{valeur}</span>
      <span>{titre}</span>
    </div>
  );
}
