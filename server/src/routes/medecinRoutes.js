const express = require('express');
const router = express.Router();
const {
  getAllMedecins,
  getMedecinById,
  createMedecin,
  updateMedecin,
  deleteMedecin
} = require('../controllers/medecinController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Routes publiques
router.get('/', getAllMedecins);
router.get('/:id', getMedecinById);

// Routes admin
router.post('/', protect, adminOnly, createMedecin);
router.put('/:id', protect, adminOnly, updateMedecin);
router.delete('/:id', protect, adminOnly, deleteMedecin);

module.exports = router;
