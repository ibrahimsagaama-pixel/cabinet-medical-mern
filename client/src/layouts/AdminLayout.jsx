import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

// Même idée que RootLayout : le menu reste affiché, seule la page dans <Outlet /> change
export default function AdminLayout() {
  return (
    <div className="admin">
      <nav className="admin-menu">
        <strong>Administration</strong>
        <NavLink to="/admin" end>Tableau de bord</NavLink>
        <NavLink to="/admin/rendezvous">Rendez-vous</NavLink>
        <NavLink to="/admin/medecins">Médecins</NavLink>
        <NavLink to="/admin/services">Services</NavLink>
        <NavLink to="/admin/utilisateurs">Utilisateurs</NavLink>
      </nav>
      <section className="admin-page">
        <Outlet />
      </section>
    </div>
  );
}
