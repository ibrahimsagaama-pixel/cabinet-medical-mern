const Service = require('../models/serviceModel');
const Medecin = require('../models/medecinModel');
const RendezVous = require('../models/rendezVousModel');
const gererErreur = require('../utils/gererErreur');

// GET /api/services
const getAllServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.status(200).json(services);
  } catch (err) {
    gererErreur(res, err);
  }
};

// POST /api/services (admin)
const createService = async (req, res) => {
  try {
    const { nom, description, prix } = req.body;
    const service = await Service.create({ nom, description, prix });
    res.status(201).json(service);
  } catch (err) {
    gererErreur(res, err);
  }
};

// PUT /api/services/:id (admin)
const updateService = async (req, res) => {
  try {
    const { nom, description, prix } = req.body;
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service non trouvé' });
    }
    service.nom = nom;
    service.description = description;
    service.prix = prix;
    await service.save();
    res.status(200).json(service);
  } catch (err) {
    gererErreur(res, err);
  }
};

// DELETE /api/services/:id (admin)
const deleteService = async (req, res) => {
  try {
    // On refuse si le service est encore utilisé quelque part
    const medecin = await Medecin.findOne({ services: req.params.id });
    const rdv = await RendezVous.findOne({ service: req.params.id });
    if (medecin || rdv) {
      return res.status(400).json({ message: 'Impossible : ce service est encore utilisé' });
    }
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service non trouvé' });
    }
    res.status(200).json({ message: 'Service supprimé' });
  } catch (err) {
    gererErreur(res, err);
  }
};

module.exports = { getAllServices, createService, updateService, deleteService };
