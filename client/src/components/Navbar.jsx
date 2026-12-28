import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-contenu">
        <Link to="/" className="logo">Cabinet médical</Link>

        <nav>
          {/* Liens visibles par tout le monde */}
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/medecins">Médecins</NavLink>

          {/* Liens du patient */}
          {user && user.role === 'user' && (
            <>
              <NavLink to="/mes-rendezvous">Mes rendez-vous</NavLink>
              <NavLink to="/mon-dossier">Mon dossier</NavLink>
            </>
          )}

          {/* L'admin a un seul lien : son menu est dans AdminLayout */}
          {user && user.role === 'admin' && (
            <NavLink to="/admin">Administration</NavLink>
          )}
        </nav>

        <div className="navbar-actions">
          <button className="btn btn-clair" onClick={toggleTheme}>
            {theme === 'light' ? 'Mode sombre' : 'Mode clair'}
          </button>
          {user ? (
            <>
              <span>{user.nom}</span>
              <button className="btn btn-clair" onClick={handleLogout}>Déconnexion</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Connexion</NavLink>
              <Link to="/register" className="btn">S'inscrire</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
