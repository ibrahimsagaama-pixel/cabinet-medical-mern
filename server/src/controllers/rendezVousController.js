const RendezVous = require('../models/rendezVousModel');
const Medecin = require('../models/medecinModel');
const gererErreur = require('../utils/gererErreur');

// POST /api/rendezvous (patient connecté)
const createRendezVous = async (req, res) => {
  try {
    const { medecin, service, date, heure, motif } = req.body;
    if (!medecin || !service || !date || !heure) {
      return res.status(400).json({ message: 'Médecin, service, date et heure sont obligatoires' });
    }

    // Les dates "AAAA-MM-JJ" se comparent directement comme du texte
    const aujourdhui = new Date().toISOString().split('T')[0];
    if (date <= aujourdhui) {
      return res.status(400).json({ message: 'Choisissez une date à partir de demain' });
    }

    const medecinTrouve = await Medecin.findById(medecin);
    if (!medecinTrouve) {
      return res.status(404).json({ message: 'Médecin non trouvé' });
    }

    // Le service choisi doit être dans le tableau services du médecin
    const proposeService = medecinTrouve.services.some((id) => id.toString() === service);
    if (!proposeService) {
      return res.status(400).json({ message: 'Ce médecin ne propose pas ce service' });
    }

    // Un rendez-vous annulé libère l'heure ($ne = "not equal", différent de)
    const dejaPris = await RendezVous.findOne({ medecin, date, heure, statut: { $ne: 'annulé' } });
    if (dejaPris) {
      return res.status(409).json({ message: 'Cette heure est déjà réservée' });
    }

    const rdv = await RendezVous.create({
      patient: req.user._id, // vient du token, pas du body
      medecin,
      service,
      date,
      heure,
      motif
    });
    res.status(201).json(rdv);
  } catch (err) {
    gererErreur(res, err);
  }
};

// GET /api/rendezvous/heures-prises?medecin=ID&date=2027-01-15
const getHeuresPrises = async (req, res) => {
  try {
    const { medecin, date } = req.query;
    const rdvs = await RendezVous.find({ medecin, date, statut: { $ne: 'annulé' } });
    // On renvoie seulement les heures : ["09:00", "14:00"]
    res.status(200).json(rdvs.map((r) => r.heure));
  } catch (err) {
    gererErreur(res, err);
  }
};

// GET /api/rendezvous/mes-rendezvous (patient connecté)
const getMesRendezVous = async (req, res) => {
  try {
    const rdvs = await RendezVous.find({ patient: req.user._id })
      .populate('medecin', 'nom specialite')
      .populate('service', 'nom prix')
      .sort({ date: 1, heure: 1 });
    res.status(200).json(rdvs);
  } catch (err) {
    gererErreur(res, err);
  }
};

// GET /api/rendezvous (admin)
const getAllRendezVous = async (req, res) => {
  try {
    const rdvs = await RendezVous.find()
      .populate('patient', 'nom email')
      .populate('medecin', 'nom specialite')
      .populate('service', 'nom prix')
      .sort({ date: 1, heure: 1 });
    res.status(200).json(rdvs);
  } catch (err) {
    gererErreur(res, err);
  }
};

// PUT /api/rendezvous/:id/annuler (le patient propriétaire ou l'admin)
const annulerRendezVous = async (req, res) => {
  try {
    const rdv = await RendezVous.findById(req.params.id);
    if (!rdv) {
      return res.status(404).json({ message: 'Rendez-vous non trouvé' });
    }
    if (rdv.patient.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: "Ce rendez-vous n'est pas le vôtre" });
    }
    if (rdv.statut === 'terminé') {
      return res.status(400).json({ message: 'Ce rendez-vous est déjà terminé' });
    }
    rdv.statut = 'annulé';
    await rdv.save();
    res.status(200).json(rdv);
  } catch (err) {
    gererErreur(res, err);
  }
};

// PUT /api/rendezvous/:id/statut (admin)
const updateStatut = async (req, res) => {
  try {
    const rdv = await RendezVous.findById(req.params.id);
    if (!rdv) {
      return res.status(404).json({ message: 'Rendez-vous non trouvé' });
    }
    // Un rendez-vous annulé ne revient pas : son heure est peut-être déjà reprise
    if (rdv.statut === 'annulé') {
      return res.status(400).json({ message: 'Ce rendez-vous est annulé' });
    }
    const { statut, compteRendu } = req.body;
    // Pour terminer une consultation, il faut écrire le compte-rendu
    if (statut === 'terminé') {
      if (!compteRendu) {
        return res.status(400).json({ message: 'Le compte-rendu est obligatoire' });
      }
      rdv.compteRendu = compteRendu;
    }
    rdv.statut = statut;
    await rdv.save();
    res.status(200).json(rdv);
  } catch (err) {
    gererErreur(res, err);
  }
};

// DELETE /api/rendezvous/:id (admin)
const deleteRendezVous = async (req, res) => {
  try {
    const rdv = await RendezVous.findByIdAndDelete(req.params.id);
    if (!rdv) {
      return res.status(404).json({ message: 'Rendez-vous non trouvé' });
    }
    res.status(200).json({ message: 'Rendez-vous supprimé' });
  } catch (err) {
    gererErreur(res, err);
  }
};

module.exports = {
  createRendezVous,
  getHeuresPrises,
  getMesRendezVous,
  getAllRendezVous,
  annulerRendezVous,
  updateStatut,
  deleteRendezVous
};
