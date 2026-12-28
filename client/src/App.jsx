import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import AdminLayout from './layouts/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Accueil from './pages/Accueil';
import Medecins from './pages/Medecins';
import MedecinDetail from './pages/MedecinDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import RendezVousCreate from './pages/RendezVousCreate';
import MesRendezVous from './pages/MesRendezVous';
import MonDossier from './pages/MonDossier';
import TableauDeBord from './pages/admin/TableauDeBord';
import AdminRendezVous from './pages/admin/AdminRendezVous';
import AdminMedecins from './pages/admin/AdminMedecins';
import AdminServices from './pages/admin/AdminServices';
import AdminUtilisateurs from './pages/admin/AdminUtilisateurs';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        {/* 1. Pages publiques */}
        <Route index element={<Accueil />} />
        <Route path="medecins" element={<Medecins />} />
        <Route path="medecins/:id" element={<MedecinDetail />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* 2. Espace patient : il faut être connecté */}
        <Route path="medecins/:id/reserver" element={<ProtectedRoute><RendezVousCreate /></ProtectedRoute>} />
        <Route path="mes-rendezvous" element={<ProtectedRoute><MesRendezVous /></ProtectedRoute>} />
        <Route path="mon-dossier" element={<ProtectedRoute><MonDossier /></ProtectedRoute>} />

        {/* 3. Espace admin : une seule protection pour toutes les pages enfants */}
        <Route path="admin" element={<ProtectedRoute adminOnly={true}><AdminLayout /></ProtectedRoute>}>
          <Route index element={<TableauDeBord />} />
          <Route path="rendezvous" element={<AdminRendezVous />} />
          <Route path="medecins" element={<AdminMedecins />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="utilisateurs" element={<AdminUtilisateurs />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
