const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// 1. Vérifie que l'utilisateur est connecté (token valide)
const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Non autorisé, aucun token fourni' });
  }

  try {
    // "Bearer eyJhb..." -> on garde seulement la 2e partie
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // On met l'utilisateur dans req.user pour les contrôleurs suivants
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ message: 'Utilisateur introuvable' });
    }
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Votre session a expiré, reconnectez-vous' });
    }
    return res.status(401).json({ message: 'Token invalide' });
  }
};

// 2. Vérifie que l'utilisateur est admin (toujours placé après protect)
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Accès refusé : réservé à l\'administrateur' });
  }
  next();
};

module.exports = { protect, adminOnly };
