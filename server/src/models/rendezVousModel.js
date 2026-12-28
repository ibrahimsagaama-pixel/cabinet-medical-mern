const mongoose = require('mongoose');

// Relations 1-N : un patient a plusieurs rendez-vous, un médecin aussi
const rendezVousSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    medecin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Medecin',
      required: [true, 'Le médecin est obligatoire']
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: [true, 'Le service est obligatoire']
    },
    // Date au format "2027-01-15" (ce que renvoie <input type="date">)
    date: {
      type: String,
      required: [true, 'La date est obligatoire'],
      match: [/^\d{4}-\d{2}-\d{2}$/, 'Format de date invalide']
    },
    heure: {
      type: String,
      required: [true, "L'heure est obligatoire"],
      enum: {
        values: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
        message: "Cette heure n'est pas proposée par le cabinet"
      }
    },
    motif: {
      type: String,
      default: '',
      maxlength: [200, 'Le motif ne peut pas dépasser 200 caractères']
    },
    statut: {
      type: String,
      enum: {
        values: ['en attente', 'confirmé', 'terminé', 'annulé'],
        message: 'Statut invalide'
      },
      default: 'en attente'
    },
    // Écrit par l'admin quand la consultation est terminée
    compteRendu: {
      type: String,
      default: '',
      maxlength: [500, 'Le compte-rendu ne peut pas dépasser 500 caractères']
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('RendezVous', rendezVousSchema);
