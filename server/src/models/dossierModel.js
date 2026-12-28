const mongoose = require('mongoose');

// Relation 1-1 : un patient possède un seul dossier (grâce à unique: true)
const dossierSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    telephone: {
      type: String,
      default: '',
      match: [/^(\d{8})?$/, 'Le téléphone doit contenir 8 chiffres']
    },
    dateNaissance: { type: String, default: '' },
    groupeSanguin: {
      type: String,
      enum: ['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
      default: ''
    },
    allergies: {
      type: String,
      default: '',
      maxlength: [200, 'Allergies : 200 caractères maximum']
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Dossier', dossierSchema);
