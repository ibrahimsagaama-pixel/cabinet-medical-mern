const Medecin = require('../models/medecinModel');
const RendezVous = require('../models/rendezVousModel');
const gererErreur = require('../utils/gererErreur');

// GET /api/medecins            -> tous les médecins
// GET /api/medecins?service=ID -> seulement ceux qui proposent ce service
const getAllMedecins = async (req, res) => {
  try {
    const { service } = req.query;
    const filtre = {};
    if (service) {
      // Mongoose cherche l'id à l'intérieur du tableau services
      filtre.services = service;
    }
    const medecins = await Medecin.find(filtre).populate('services', 'nom prix');
    res.status(200).json(medecins);
  } catch (err) {
    gererErreur(res, err);
  }
};

// GET /api/medecins/:id
const getMedecinById = async (req, res) => {
  try {
    const medecin = await Medecin.findById(req.params.id).populate('services');
    if (!medecin) {
      return res.status(404).json({ message: 'Médecin non trouvé' });
    }
    res.status(200).json(medecin);
  } catch (err) {
    gererErreur(res, err);
  }
};

// POST /api/medecins (admin)
const createMedecin = async (req, res) => {
  try {
    const { nom, specialite, telephone, services } = req.body;
    // services est un tableau d'ids : ["66a...", "66b..."]
    const medecin = await Medecin.create({ nom, specialite, telephone, services });
    await medecin.populate('services', 'nom prix');
    res.status(201).json(medecin);
  } catch (err) {
    gererErreur(res, err);
  }
};

// PUT /api/medecins/:id (admin)
const updateMedecin = async (req, res) => {
  try {
    const { nom, specialite, telephone, services } = req.body;
    const medecin = await Medecin.findById(req.params.id);
    if (!medecin) {
      return res.status(404).json({ message: 'Médecin non trouvé' });
    }
    medecin.nom = nom;
    medecin.specialite = specialite;
    medecin.telephone = telephone;
    medecin.services = services;
    await medecin.save();
    await medecin.populate('services', 'nom prix');
    res.status(200).json(medecin);
  } catch (err) {
    gererErreur(res, err);
  }
};

// DELETE /api/medecins/:id (admin)
const deleteMedecin = async (req, res) => {
  try {
    // On refuse si le médecin a des rendez-vous (sinon ils pointeraient vers rien)
    const rdv = await RendezVous.findOne({ medecin: req.params.id });
    if (rdv) {
      return res.status(400).json({ message: 'Impossible : ce médecin a des rendez-vous' });
    }
    const medecin = await Medecin.findByIdAndDelete(req.params.id);
    if (!medecin) {
      return res.status(404).json({ message: 'Médecin non trouvé' });
    }
    res.status(200).json({ message: 'Médecin supprimé' });
  } catch (err) {
    gererErreur(res, err);
  }
};

module.exports = {
  getAllMedecins,
  getMedecinById,
  createMedecin,
  updateMedecin,
  deleteMedecin
};
