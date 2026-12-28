const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const dossierRoutes = require('./routes/dossierRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const medecinRoutes = require('./routes/medecinRoutes');
const rendezVousRoutes = require('./routes/rendezVousRoutes');

// Charge les variables du fichier .env dans process.env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares globaux (toujours avant les routes)
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

// Montage des routeurs
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/dossiers', dossierRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/medecins', medecinRoutes);
app.use('/api/rendezvous', rendezVousRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API du cabinet médical' });
});

// On se connecte d'abord à MongoDB, puis on démarre le serveur
(async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Serveur en écoute sur http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Erreur de démarrage :', err.message);
    process.exit(1);
  }
})();
