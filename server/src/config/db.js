const mongoose = require('mongoose');

async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI est manquant dans le fichier .env');
  }
  await mongoose.connect(uri);
  console.log('Connexion à MongoDB réussie');
}

module.exports = connectDB;
