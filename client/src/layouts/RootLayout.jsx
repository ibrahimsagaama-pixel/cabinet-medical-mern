import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import NotificationToast from '../components/NotificationToast';

export default function RootLayout() {
  return (
    <div className="layout">
      <Navbar />
      <main className="container">
        {/* La page active s'affiche ici */}
        <Outlet />
      </main>
      <Footer />
      <NotificationToast />
    </div>
  );
}
