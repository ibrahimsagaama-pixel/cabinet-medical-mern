const Dossier = require('../models/dossierModel');
const gererErreur = require('../utils/gererErreur');

// GET /api/dossiers/me (le patient connecté)
const getMonDossier = async (req, res) => {
  try {
    const dossier = await Dossier.findOne({ patient: req.user._id }).populate('patient', 'nom email');
    if (!dossier) {
      return res.status(404).json({ message: 'Dossier non trouvé' });
    }
    res.status(200).json(dossier);
  } catch (err) {
    gererErreur(res, err);
  }
};

// PUT /api/dossiers/me
const updateMonDossier = async (req, res) => {
  try {
    const dossier = await Dossier.findOne({ patient: req.user._id });
    if (!dossier) {
      return res.status(404).json({ message: 'Dossier non trouvé' });
    }
    const { telephone, dateNaissance, groupeSanguin, allergies } = req.body;
    dossier.telephone = telephone;
    dossier.dateNaissance = dateNaissance;
    dossier.groupeSanguin = groupeSanguin;
    dossier.allergies = allergies;
    await dossier.save();
    res.status(200).json(dossier);
  } catch (err) {
    gererErreur(res, err);
  }
};

// GET /api/dossiers/patient/:userId (admin)
const getDossierPatient = async (req, res) => {
  try {
    const dossier = await Dossier.findOne({ patient: req.params.userId }).populate('patient', 'nom email');
    if (!dossier) {
      return res.status(404).json({ message: 'Dossier non trouvé' });
    }
    res.status(200).json(dossier);
  } catch (err) {
    gererErreur(res, err);
  }
};

module.exports = { getMonDossier, updateMonDossier, getDossierPatient };
