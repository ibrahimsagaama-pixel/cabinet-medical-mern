const express = require('express');
const router = express.Router();
const {
  createRendezVous,
  getHeuresPrises,
  getMesRendezVous,
  getAllRendezVous,
  annulerRendezVous,
  updateStatut,
  deleteRendezVous
} = require('../controllers/rendezVousController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Utilisateur connecté
router.post('/', protect, createRendezVous);
router.get('/heures-prises', protect, getHeuresPrises);
router.get('/mes-rendezvous', protect, getMesRendezVous);
router.put('/:id/annuler', protect, annulerRendezVous);

// Admin
router.get('/', protect, adminOnly, getAllRendezVous);
router.put('/:id/statut', protect, adminOnly, updateStatut);
router.delete('/:id', protect, adminOnly, deleteRendezVous);

module.exports = router;
