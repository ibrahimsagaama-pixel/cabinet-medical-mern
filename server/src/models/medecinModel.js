const mongoose = require('mongoose');

const medecinSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: [true, 'Le nom du médecin est obligatoire'],
      trim: true
    },
    specialite: {
      type: String,
      required: [true, 'La spécialité est obligatoire'],
      trim: true
    },
    telephone: {
      type: String,
      required: [true, 'Le téléphone est obligatoire'],
      match: [/^\d{8}$/, 'Le téléphone doit contenir 8 chiffres']
    },
    // Relation N-N : un médecin propose plusieurs services,
    // et un même service est proposé par plusieurs médecins
    services: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Medecin', medecinSchema);
