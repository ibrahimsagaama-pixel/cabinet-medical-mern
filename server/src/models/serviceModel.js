const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: [true, 'Le nom du service est obligatoire'],
      unique: true,
      trim: true
    },
    description: { type: String, default: '' },
    prix: {
      type: Number,
      required: [true, 'Le prix est obligatoire'],
      min: [0, 'Le prix ne peut pas être négatif']
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);
