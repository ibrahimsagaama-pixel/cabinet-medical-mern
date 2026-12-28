import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import api from '../../services/api';
import { showToast } from '../../redux/uiSlice';

const FORM_VIDE = { nom: '', description: '', prix: '' };

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(FORM_VIDE);
  const [idModifie, setIdModifie] = useState(null); // null = ajout, sinon = modification
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await api.get('/services');
        setServices(res.data);
      } catch (err) {
        setErreur('Impossible de charger les services.');
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const viderFormulaire = () => {
    setForm(FORM_VIDE);
    setIdModifie(null);
    setErreur('');
  };

  // Bouton Modifier : on remplit le formulaire avec le service choisi
  const handleModifier = (service) => {
    setForm({ nom: service.nom, description: service.description, prix: service.prix });
    setIdModifie(service._id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (idModifie) {
        const res = await api.put(`/services/${idModifie}`, form);
        setServices(services.map((s) => (s._id === idModifie ? res.data : s)));
        dispatch(showToast({ message: 'Service modifié' }));
      } else {
        const res = await api.post('/services', form);
        setServices([...services, res.data]);
        dispatch(showToast({ message: 'Service ajouté' }));
      }
      viderFormulaire();
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur.');
    }
  };

  const handleSupprimer = async (id) => {
    if (!window.confirm('Supprimer ce service ?')) return;
    try {
      await api.delete(`/services/${id}`);
      setServices(services.filter((s) => s._id !== id));
      if (id === idModifie) viderFormulaire();
      dispatch(showToast({ message: 'Service supprimé' }));
    } catch (err) {
      dispatch(showToast({ message: err.response?.data?.message || 'Erreur', type: 'echec' }));
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h1>Services</h1>
      <form className="formulaire" onSubmit={handleSubmit}>
        <h2>{idModifie ? 'Modifier le service' : 'Ajouter un service'}</h2>
        {erreur && <p className="erreur">{erreur}</p>}
        <label htmlFor="nom">Nom</label>
        <input id="nom" name="nom" value={form.nom} onChange={handleChange} required />
        <label htmlFor="description">Description</label>
        <input id="description" name="description" value={form.description} onChange={handleChange} />
        <label htmlFor="prix">Prix (DT)</label>
        <input id="prix" type="number" name="prix" min="0" value={form.prix} onChange={handleChange} required />
        <div className="actions">
          <button type="submit" className="btn">{idModifie ? 'Enregistrer' : 'Ajouter'}</button>
          {idModifie && <button type="button" className="btn btn-gris" onClick={viderFormulaire}>Abandonner</button>}
        </div>
      </form>

      <table>
        <thead>
          <tr><th>Nom</th><th>Description</th><th>Prix</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s._id}>
              <td>{s.nom}</td>
              <td>{s.description}</td>
              <td>{s.prix} DT</td>
              <td className="actions">
                <button className="btn btn-gris" onClick={() => handleModifier(s)}>Modifier</button>
                <button className="btn btn-danger" onClick={() => handleSupprimer(s._id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
