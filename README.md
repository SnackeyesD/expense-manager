# 💰 Application de Gestion des Dépenses Personnelles

Application full-stack moderne pour gérer vos dépenses personnelles avec authentification, filtrage avancé et interface responsive.

## 📋 Table des matières

- [Technologies utilisées](#technologies-utilisées)
- [Fonctionnalités](#fonctionnalités)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Lancement de l'application](#lancement-de-lapplication)
- [Structure du projet](#structure-du-projet)
- [API Endpoints](#api-endpoints)
- [Améliorations possibles](#améliorations-possibles)

## 🛠 Technologies utilisées

### Frontend
- **React 18** - Framework UI
- **React Router DOM** - Navigation
- **React Hook Form** - Gestion des formulaires
- **Axios** - Client HTTP
- **Tailwind CSS** - Styling
- **Context API** - Gestion d'état

### Backend
- **Express.js** - Framework Node.js
- **Prisma ORM** - ORM pour PostgreSQL
- **PostgreSQL** - Base de données
- **JWT** - Authentification
- **bcryptjs** - Hashage des mots de passe
- **express-validator** - Validation des données

### DevOps
- **Docker & Docker Compose** - Conteneurisation
- **Node 18 Alpine** - Images Docker légères

## ✨ Fonctionnalités

### Authentification
- ✅ Inscription avec email et mot de passe
- ✅ Connexion avec JWT
- ✅ Protection des routes
- ✅ Déconnexion

### Gestion des dépenses
- ✅ Ajout de dépenses avec montant, catégorie, date et description
- ✅ Suppression avec confirmation
- ✅ Liste paginée des dépenses
- ✅ Filtrage par catégorie
- ✅ Recherche par description
- ✅ Affichage du total (global et filtré)

### Interface
- ✅ Design responsive (mobile-first)
- ✅ Mode sombre/clair
- ✅ Validation des formulaires côté client
- ✅ Messages d'erreur clairs
- ✅ Icônes pour chaque catégorie

### Backend
- ✅ Validation des données côté serveur
- ✅ Gestion des erreurs avec codes HTTP appropriés
- ✅ Pagination des résultats
- ✅ Relations utilisateur-dépenses

## 📦 Prérequis

- **Docker** et **Docker Compose** installés
- **Git** pour cloner le repository

## 🚀 Installation

### 1. Cloner le repository

```bash
git clone <votre-repo-url>
cd expense-tracker
```

### 2. Configuration des variables d'environnement

#### Backend

```bash
cd backend
cp .env.example .env
```

Modifiez le fichier `.env` si nécessaire (les valeurs par défaut fonctionnent avec Docker).

#### Frontend

```bash
cd frontend
cp .env.example .env
```

## 🏃 Lancement de l'application

### Avec Docker (Recommandé)

À la racine du projet :

```bash
# Construire et démarrer tous les services
docker-compose up --build

# En arrière-plan
docker-compose up -d --build
```

L'application sera accessible à :
- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:4000
- **PostgreSQL** : localhost:5432

### Arrêter l'application

```bash
docker-compose down

# Pour supprimer les volumes (données)
docker-compose down -v
```

### Sans Docker (Développement local)

#### Backend

```bash
cd backend

# Installer les dépendances
npm install

# Configurer PostgreSQL localement et mettre à jour DATABASE_URL dans .env

# Générer le client Prisma
npx prisma generate

# Lancer les migrations
npx prisma migrate dev

# Démarrer le serveur
npm run dev
```

#### Frontend

```bash
cd frontend

# Installer les dépendances
npm install

# Démarrer l'application
npm start
```

## 📁 Structure du projet

```
expense-tracker/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma          # Schéma de la base de données
│   ├── src/
│   │   ├── controllers/           # Logique métier
│   │   │   ├── auth.controller.js
│   │   │   └── expense.controller.js
│   │   ├── middleware/            # Middlewares Express
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── routes/                # Routes API
│   │   │   ├── auth.routes.js
│   │   │   └── expense.routes.js
│   │   └── server.js              # Point d'entrée
│   ├── Dockerfile
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/            # Composants réutilisables
│   │   │   ├── ExpenseForm.js
│   │   │   ├── ExpenseList.js
│   │   │   ├── ExpenseItem.js
│   │   │   ├── FilterBar.js
│   │   │   ├── TotalDisplay.js
│   │   │   └── Pagination.js
│   │   ├── context/               # Context API
│   │   │   ├── AuthContext.js
│   │   │   └── ThemeContext.js
│   │   ├── pages/                 # Pages principales
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── services/              # Services API
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── Dockerfile
│   ├── package.json
│   ├── tailwind.config.js
│   └── .env.example
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## 🔌 API Endpoints

### Authentification

| Méthode | Endpoint | Description | Auth requise |
|---------|----------|-------------|--------------|
| POST | `/api/auth/register` | Créer un compte | Non |
| POST | `/api/auth/login` | Se connecter | Non |

#### Exemple Register/Login

```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe" // optionnel pour register
}
```

### Dépenses

| Méthode | Endpoint | Description | Auth requise |
|---------|----------|-------------|--------------|
| GET | `/api/expenses` | Lister les dépenses | Oui |
| GET | `/api/expenses/:id` | Obtenir une dépense | Oui |
| POST | `/api/expenses` | Créer une dépense | Oui |
| DELETE | `/api/expenses/:id` | Supprimer une dépense | Oui |
| GET | `/api/expenses/stats/total` | Obtenir le total | Oui |

#### Paramètres de requête GET /api/expenses

- `page` : Numéro de page (défaut: 1)
- `limit` : Éléments par page (défaut: 10, max: 100)
- `category` : Filtrer par catégorie
- `search` : Rechercher dans les descriptions

#### Exemple POST /api/expenses

```json
{
  "amount": 29.99,
  "category": "Alimentation",
  "date": "2024-01-21",
  "description": "Courses au supermarché" // optionnel
}
```

### Catégories disponibles

- Alimentation
- Transport
- Logement
- Loisirs
- Santé
- Éducation
- Autre

## 🎯 Améliorations possibles

### Fonctionnalités
- [ ] Modification des dépenses
- [ ] Export des données (CSV, PDF)
- [ ] Graphiques et statistiques avancées (par mois, année)
- [ ] Budgets mensuels par catégorie
- [ ] Notifications de dépassement de budget
- [ ] Récurrences (dépenses mensuelles automatiques)
- [ ] Multi-devises
- [ ] Partage de dépenses entre utilisateurs
- [ ] Upload de reçus/factures

### Technique
- [ ] Tests unitaires et d'intégration
- [ ] CI/CD avec GitHub Actions
- [ ] Rate limiting sur l'API
- [ ] Logs structurés (Winston, Pino)
- [ ] Monitoring (Prometheus, Grafana)
- [ ] Cache Redis pour les totaux
- [ ] WebSockets pour les mises à jour en temps réel
- [ ] Migration vers TypeScript
- [ ] Optimisation des requêtes Prisma
- [ ] Compression des réponses API

### UX/UI
- [ ] Animations et transitions
- [ ] Mode d'affichage liste/grille
- [ ] Tri des dépenses (date, montant, catégorie)
- [ ] Thèmes personnalisables
- [ ] PWA pour utilisation hors ligne
- [ ] Raccourcis clavier
- [ ] Internationalisation (i18n)

## 📝 Workflow Git recommandé

```bash
# Créer une branche pour chaque fonctionnalité
git checkout -b feature/nom-de-la-fonctionnalite

# Commits atomiques et clairs
git commit -m "feat: ajout du formulaire de dépense"
git commit -m "fix: correction de la validation du montant"
git commit -m "style: amélioration du responsive mobile"

# Merger vers main
git checkout main
git merge feature/nom-de-la-fonctionnalite
git push origin main
```

### Convention de commits

- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation
- `style:` Formatage, style CSS
- `refactor:` Refactoring du code
- `test:` Ajout de tests
- `chore:` Maintenance, configuration

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

MIT

## 👤 Auteur

Votre nom - [Votre GitHub](https://github.com/votre-username)

---

**Note** : N'oubliez pas de changer le `JWT_SECRET` en production et d'utiliser des variables d'environnement sécurisées !