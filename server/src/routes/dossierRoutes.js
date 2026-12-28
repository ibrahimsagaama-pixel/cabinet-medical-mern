const express = require('express');
const router = express.Router();
const {
  getMonDossier,
  updateMonDossier,
  getDossierPatient
} = require('../controllers/dossierController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/me', protect, getMonDossier);
router.put('/me', protect, updateMonDossier);
router.get('/patient/:userId', protect, adminOnly, getDossierPatient);

module.exports = router;
