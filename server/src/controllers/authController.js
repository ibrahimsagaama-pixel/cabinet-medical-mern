const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const Dossier = require('../models/dossierModel');
const gererErreur = require('../utils/gererErreur');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const { nom, email, password } = req.body;
    if (!nom || !email || !password) {
      return res.status(400).json({ message: 'Nom, email et mot de passe requis' });
    }
    // On vérifie la longueur AVANT le hachage (un hash fait toujours 60 caractères)
    if (password.length < 6) {
      return res.status(400).json({ message: 'Mot de passe : 6 caractères minimum' });
    }
    const existe = await User.findOne({ email });
    if (existe) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé' });
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    // role est toujours 'user' : personne ne peut s'inscrire comme admin
    const user = await User.create({ nom, email, password: hash, role: 'user' });

    // Relation 1-1 : on crée tout de suite le dossier vide du patient
    await Dossier.create({ patient: user._id });

    res.status(201).json({ message: 'Compte créé, vous pouvez vous connecter' });
  } catch (err) {
    gererErreur(res, err);
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe requis' });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }
    res.status(200).json({
      token: generateToken(user._id, user.role),
      user: { id: user._id, nom: user.nom, email: user.email, role: user.role }
    });
  } catch (err) {
    gererErreur(res, err);
  }
};

module.exports = { register, login };
