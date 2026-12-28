import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import api from '../../services/api';
import { showToast } from '../../redux/uiSlice';

// services contient les ids des services cochés
const FORM_VIDE = { nom: '', specialite: '', telephone: '', services: [] };

export default function AdminMedecins() {
  const [medecins, setMedecins] = useState([]);
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(FORM_VIDE);
  const [idModifie, setIdModifie] = useState(null); // null = ajout, sinon = modification
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchDonnees() {
      try {
        // Les deux requêtes partent en même temps
        const [resMedecins, resServices] = await Promise.all([
          api.get('/medecins'),
          api.get('/services')
        ]);
        setMedecins(resMedecins.data);
        setServices(resServices.data);
      } catch (err) {
        setErreur('Impossible de charger les données.');
      } finally {
        setLoading(false);
      }
    }
    fetchDonnees();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Coche ou décoche un service (relation N-N)
  const handleService = (id) => {
    if (form.services.includes(id)) {
      setForm({ ...form, services: form.services.filter((s) => s !== id) });
    } else {
      setForm({ ...form, services: [...form.services, id] });
    }
  };

  const viderFormulaire = () => {
    setForm(FORM_VIDE);
    setIdModifie(null);
    setErreur('');
  };

  const handleModifier = (medecin) => {
    setForm({
      nom: medecin.nom,
      specialite: medecin.specialite,
      telephone: medecin.telephone,
      services: medecin.services.map((s) => s._id) // objets -> ids
    });
    setIdModifie(medecin._id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (idModifie) {
        const res = await api.put(`/medecins/${idModifie}`, form);
        setMedecins(medecins.map((m) => (m._id === idModifie ? res.data : m)));
        dispatch(showToast({ message: 'Médecin modifié' }));
      } else {
        const res = await api.post('/medecins', form);
        setMedecins([...medecins, res.data]);
        dispatch(showToast({ message: 'Médecin ajouté' }));
      }
      viderFormulaire();
    } catch (err) {
      setErreur(err.response?.data?.message || 'Impossible de contacter le serveur.');
    }
  };

  const handleSupprimer = async (id) => {
    if (!window.confirm('Supprimer ce médecin ?')) return;
    try {
      await api.delete(`/medecins/${id}`);
      setMedecins(medecins.filter((m) => m._id !== id));
      if (id === idModifie) viderFormulaire();
      dispatch(showToast({ message: 'Médecin supprimé' }));
    } catch (err) {
      dispatch(showToast({ message: err.response?.data?.message || 'Erreur', type: 'echec' }));
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h1>Médecins</h1>
      <form className="formulaire" onSubmit={handleSubmit}>
        <h2>{idModifie ? 'Modifier le médecin' : 'Ajouter un médecin'}</h2>
        {erreur && <p className="erreur">{erreur}</p>}
        <label htmlFor="nom">Nom</label>
        <input id="nom" name="nom" value={form.nom} onChange={handleChange} required />
        <label htmlFor="specialite">Spécialité</label>
        <input id="specialite" name="specialite" value={form.specialite} onChange={handleChange} required />
        <label htmlFor="telephone">Téléphone (8 chiffres)</label>
        <input id="telephone" name="telephone" value={form.telephone} onChange={handleChange} required />

        <p>Services proposés :</p>
        {services.map((s) => (
          <label key={s._id} className="case">
            <input
              type="checkbox"
              checked={form.services.includes(s._id)}
              onChange={() => handleService(s._id)}
            />
            {s.nom}
          </label>
        ))}

        <div className="actions">
          <button type="submit" className="btn">{idModifie ? 'Enregistrer' : 'Ajouter'}</button>
          {idModifie && <button type="button" className="btn btn-gris" onClick={viderFormulaire}>Abandonner</button>}
        </div>
      </form>

      <table>
        <thead>
          <tr><th>Nom</th><th>Spécialité</th><th>Services</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {medecins.map((m) => (
            <tr key={m._id}>
              <td>{m.nom}</td>
              <td>{m.specialite}</td>
              <td>{m.services.map((s) => s.nom).join(', ')}</td>
              <td className="actions">
                <button className="btn btn-gris" onClick={() => handleModifier(m)}>Modifier</button>
                <button className="btn btn-danger" onClick={() => handleSupprimer(m._id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
