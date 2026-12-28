// Fonction appelée dans tous les catch des contrôleurs.
// Elle choisit le bon code HTTP selon le type d'erreur.
const gererErreur = (res, err) => {
  // Une règle du schéma n'est pas respectée (required, match, enum...)
  if (err.name === 'ValidationError') {
    const premiereErreur = Object.values(err.errors)[0];
    return res.status(400).json({ message: premiereErreur.message });
  }
  // L'id envoyé n'est pas un ObjectId valide (ex : /medecins/abc)
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Identifiant invalide' });
  }
  // Valeur déjà utilisée dans un champ unique: true
  if (err.code === 11000) {
    return res.status(409).json({ message: 'Cette valeur existe déjà' });
  }
  console.error(err);
  res.status(500).json({ message: 'Erreur du serveur' });
};

module.exports = gererErreur;
