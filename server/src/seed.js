// Remplit la base avec des données d'exemple : npm run seed
// ATTENTION : ce script efface d'abord toutes les données existantes
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/userModel');
const Dossier = require('./models/dossierModel');
const Service = require('./models/serviceModel');
const Medecin = require('./models/medecinModel');
const RendezVous = require('./models/rendezVousModel');

dotenv.config();

const seed = async () => {
  try {
    if (!process.env.ADMIN_PASSWORD) {
      throw new Error('ADMIN_PASSWORD est manquant dans le fichier .env');
    }
    await connectDB(process.env.MONGODB_URI);

    await User.deleteMany();
    await Dossier.deleteMany();
    await Service.deleteMany();
    await Medecin.deleteMany();
    await RendezVous.deleteMany();

    // Le premier admin est créé ici, car l'inscription crée toujours un 'user'
    const admin = await User.create({
      nom: 'Administrateur',
      email: 'admin@cabinet.tn',
      password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 10),
      role: 'admin'
    });
    const patient = await User.create({
      nom: 'Aya Ben Salah',
      email: 'aya@test.tn',
      password: await bcrypt.hash('patient123', 10)
    });
    await Dossier.create({ patient: admin._id });
    await Dossier.create({ patient: patient._id, telephone: '20123456', groupeSanguin: 'O+' });

    const consultation = await Service.create({
      nom: 'Consultation générale',
      description: 'Examen et suivi du patient',
      prix: 50
    });
    const ecg = await Service.create({
      nom: 'Électrocardiogramme',
      description: "Contrôle de l'activité du coeur",
      prix: 80
    });
    const vaccination = await Service.create({
      nom: 'Vaccination',
      description: 'Vaccins pour adultes et enfants',
      prix: 35
    });

    await Medecin.create({
      nom: 'Dr. Sami Trabelsi',
      specialite: 'Généraliste',
      telephone: '73111222',
      services: [consultation._id, vaccination._id]
    });
    await Medecin.create({
      nom: 'Dr. Leila Mansour',
      specialite: 'Cardiologue',
      telephone: '73333444',
      services: [consultation._id, ecg._id]
    });
    await Medecin.create({
      nom: 'Dr. Karim Jaziri',
      specialite: 'Pédiatre',
      telephone: '73555666',
      services: [consultation._id, vaccination._id]
    });

    console.log('Données d\'exemple ajoutées');
  } catch (err) {
    console.error('Erreur :', err.message);
  } finally {
    await mongoose.disconnect();
  }
};

seed();
