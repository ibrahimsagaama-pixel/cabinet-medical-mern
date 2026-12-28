import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// children = la page à protéger, adminOnly = true si la page est réservée à l'admin
export default function ProtectedRoute({ children, adminOnly }) {
  const user = useSelector((state) => state.auth.user);

  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />;

  return children;
}
