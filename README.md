# Cabinet médical - Projet MERN

Application web de prise de rendez-vous pour un cabinet médical.
Projet du cours MERN Stack, École Polytechnique de Sousse.

Auteur : Ibrahim Sagaama

## Fonctionnalités

**Visiteur** : voir les services et les médecins, chercher un médecin, s'inscrire, se connecter.

**Patient (rôle `user`)** : prendre un rendez-vous, voir et annuler ses rendez-vous, lire les comptes-rendus, remplir son dossier.

**Admin (rôle `admin`)** : tableau de bord, gérer les médecins, les services et les rendez-vous, écrire le compte-rendu, voir les dossiers, changer le rôle d'un utilisateur.

## Technologies

- Back-end : Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
- Front-end : React, Vite, React Router, Redux Toolkit, Context API, Axios

## Les 5 modèles

| Modèle | Rôle | Relation |
| --- | --- | --- |
| User | compte (patient ou admin) | |
| Dossier | informations médicales du patient | 1-1 avec User |
| Service | acte proposé et son prix | |
| Medecin | médecin du cabinet | N-N avec Service |
| RendezVous | réservation | 1-N avec User, Medecin et Service |

## Installation

Il faut Node.js et un cluster MongoDB Atlas.

Back-end (terminal 1) :

```
cd server
npm install
```

Copier `.env.example`, renommer la copie en `.env`, mettre ses vraies valeurs, puis :

```
npm run seed
npm run dev
```

`npm run seed` efface la base puis ajoute des données d'exemple.

Front-end (terminal 2) :

```
cd client
npm install
npm run dev
```

Ouvrir http://localhost:5173

Comptes créés par le seed :

- Admin : `admin@cabinet.tn`, mot de passe = `ADMIN_PASSWORD` du fichier `.env`
- Patient : `aya@test.tn` / `patient123`

## Routes de l'API

| Méthode | URL | Accès |
| --- | --- | --- |
| POST | /api/auth/register | public |
| POST | /api/auth/login | public |
| GET | /api/users | admin |
| PUT | /api/users/:id/role | admin |
| GET, PUT | /api/dossiers/me | connecté |
| GET | /api/dossiers/patient/:userId | admin |
| GET | /api/services | public |
| POST | /api/services | admin |
| PUT, DELETE | /api/services/:id | admin |
| GET | /api/medecins (option `?service=ID`) | public |
| GET | /api/medecins/:id | public |
| POST | /api/medecins | admin |
| PUT, DELETE | /api/medecins/:id | admin |
| POST | /api/rendezvous | connecté |
| GET | /api/rendezvous/heures-prises | connecté |
| GET | /api/rendezvous/mes-rendezvous | connecté |
| PUT | /api/rendezvous/:id/annuler | propriétaire ou admin |
| GET | /api/rendezvous | admin |
| PUT | /api/rendezvous/:id/statut | admin |
| DELETE | /api/rendezvous/:id | admin |

## Liens en ligne

- Front-end (Vercel) : https://cabinet-medical-mern-swart.vercel.app
- API (Render) : https://cabinet-medical-api-3x5k.onrender.com