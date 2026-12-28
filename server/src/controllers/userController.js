const User = require('../models/userModel');
const gererErreur = require('../utils/gererErreur');

// GET /api/users (admin)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.status(200).json(users);
  } catch (err) {
    gererErreur(res, err);
  }
};

// PUT /api/users/:id/role (admin)
const updateRole = async (req, res) => {
  try {
    // Un admin ne peut pas s'enlever ses propres droits par erreur
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: 'Vous ne pouvez pas modifier votre propre rôle' });
    }
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    user.role = req.body.role;
    await user.save(); // save() vérifie l'enum du schéma
    res.status(200).json(user);
  } catch (err) {
    gererErreur(res, err);
  }
};

module.exports = { getAllUsers, updateRole };
