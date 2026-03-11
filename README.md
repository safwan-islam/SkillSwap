# SkillSwap 🔄

Une plateforme freelance développée en **Angular 19**, connectée à une API REST backend.

SkillSwap met en relation des clients qui publient des offres d'emploi et des freelances qui soumettent des propositions. Le flux complet — de la publication d'un job jusqu'aux avis — est géré entièrement via l'API.

---

## 🚀 Fonctionnalités

- **Authentification** — Inscription, connexion, JWT stocké dans le localStorage
- **Intercepteur HTTP** — Ajoute automatiquement le token Bearer sur toutes les requêtes protégées
- **Guards de routes** — `authGuard` bloque les utilisateurs non connectés, `guestGuard` bloque les utilisateurs déjà connectés
- **Gestion des jobs** — Créer, parcourir, modifier et terminer des offres
- **Propositions** — Soumettre, accepter et retirer des propositions
- **Avis** — Laisser une note après la complétion d'un job, moyenne recalculée automatiquement
- **Statistiques** — Données en temps réel sur la page d'accueil (utilisateurs, jobs actifs, valeur totale)
- **Gestion des erreurs** — Tous les messages d'erreur du backend sont affichés dans l'interface

---

## 🛠️ Technologies utilisées

| Technologie | Version |
|---|---|
| Angular | 19.2 |
| TypeScript | 5.7 |
| RxJS | 7.8 |
| SCSS | — |

---

## 📁 Structure du projet

```
src/
└── app/
    ├── components/
    │   ├── home/
    │   ├── login/
    │   ├── register/
    │   ├── navbar/
    │   ├── job-list/
    │   ├── job-detail/
    │   ├── job-create/
    │   ├── job-edit/
    │   ├── my-postings/
    │   ├── my-bids/
    │   └── profile/
    ├── services/
    │   ├── auth.service.ts
    │   ├── job.service.ts
    │   └── user.service.ts
    ├── interceptors/
    │   └── auth.interceptor.ts
    ├── guards/
    │   ├── auth.guard.ts
    │   └── guest.guard.ts
    ├── app.routes.ts
    └── app.config.ts
```

---

## 🔗 API

**URL de base :** `https://stingray-app-wxhhn.ondigitalocean.app`

### Endpoints utilisés

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Créer un compte |
| POST | `/auth/login` | Connexion, retourne le JWT |
| GET | `/users/me` | Profil de l'utilisateur connecté |
| GET | `/users/:username` | Profil public d'un utilisateur |
| POST | `/jobs/search` | Rechercher des jobs avec filtres |
| POST | `/jobs` | Créer un job |
| GET | `/jobs/:id` | Détails d'un job |
| PATCH | `/jobs/:id` | Modifier un job |
| GET | `/jobs/my-postings` | Mes jobs publiés |
| PATCH | `/jobs/:id/complete` | Marquer un job comme terminé |
| POST | `/jobs/:id/proposals` | Soumettre une proposition |
| GET | `/jobs/:id/proposals` | Voir les propositions (propriétaire) |
| PATCH | `/proposals/:id/accept` | Accepter une proposition |
| GET | `/proposals/my-bids` | Mes propositions soumises |
| DELETE | `/proposals/:id` | Retirer une proposition |
| POST | `/jobs/:id/reviews` | Laisser un avis |
| GET | `/reviews/user/:id` | Avis d'un utilisateur |
| GET | `/platform/stats` | Statistiques de la plateforme |

---

## ⚙️ Installation

```bash
# Cloner le dépôt
git clone https://github.com/votre-username/SkillSwap.git

# Accéder au projet
cd SkillSwap

# Installer les dépendances
npm install

# Lancer le serveur de développement
ng serve
```

Ouvrir le navigateur à `http://localhost:4200`

---

## 📋 Flux métier

```
User A s'inscrit
    ↓
User A se connecte
    ↓
User A publie un job
    ↓
User B s'inscrit et se connecte
    ↓
User B soumet une proposition
    ↓
User A accepte la proposition
    ↓
Statut du job : open → in_progress
    ↓
Un participant termine le job
    ↓
Statut du job : in_progress → completed
    ↓
Les deux participants laissent un avis
    ↓
Les notes moyennes sont mises à jour automatiquement
```

---

## 🔐 Flux d'authentification

1. L'utilisateur se connecte → l'API retourne `token` + `user`
2. Le token est stocké dans le `localStorage` sous la clé `skillswap_token`
3. L'intercepteur HTTP lit le token et ajoute `Authorization: Bearer <token>` sur chaque requête
4. En cas d'erreur 401 → token supprimé → redirection vers `/login`

---

## 👥 Équipe

| Nom | GitHub |
|---|---|
| Membre 1 | [@safwan-islam](https://github.com/safwan-islam) |
| Membre 2 | [@taffy-ai](https://github.com/taffy-ai) |

---

## 📚 Cours

**420-TT4-AS** — Tendances Technologiques  
Collège LaSalle — Montréal
