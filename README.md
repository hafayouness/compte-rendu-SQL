# 📚 API de Gestion Scolaire — Express + SQLite

API REST complète pour la gestion d'étudiants, de cours, d'inscriptions et de notes, développée en Node.js avec Express et SQLite (better-sqlite3).

## ✨ Fonctionnalités

- CRUD complet sur les étudiants et les cours.
- Inscription et désinscription d'étudiants à des cours.
- Ajout, modification et suppression de notes (0–20).
- Consultation des notes par étudiant et par cours.
- Statistiques par cours (nombre, moyenne, minimum, maximum).
- Moyenne générale par étudiant.
- Recherche paginée avec tri whitelisté.
- Protection de routes sensibles par clé API.
- Tests fonctionnels et tests de sécurité.

## 🛠️ Technologies utilisées

- Node.js
- Express.js
- SQLite / better-sqlite3
- Dotenv
- Node:test
- Supertest

## 🏗️ Architecture

Le projet suit une architecture MVC avec séparation des responsabilités.

```text
sqltp/
├── app.js
├── server.js
├── config.js
├── db.js
├── package.json
├── .env
├── .env.example
├── .gitignore
├── README.md
├── routes/
│   ├── etudiants.js
│   ├── cours.js
│   └── notes.js
├── controllers/
│   ├── etudiantsControllers.js
│   ├── coursControllers.js
│   └── notesControllers.js
├── models/
│   ├── Etudiant.js
│   ├── cours.js
│   └── notes.js
├── middlewares/
└── tests/
    ├── etudiants.test.js
    └── securite.test.js
```

## 🚀 Installation

Installer les dépendances :

```bash
npm install
```

Configurer les variables d'environnement dans le fichier `.env` à partir du fichier `.env.example`.

Démarrer le serveur :

```bash
node server.js
```

## 🔒 Sécurité

### 1. Mesures mises en place

- Validation des données entrantes.
- Nettoyage et normalisation des données.
- Vérification du format des adresses email.
- Validation des identifiants.
- Utilisation de requêtes SQL préparées pour limiter les injections SQL.
- Protection de routes sensibles par clé API.
- Masquage de l'en-tête HTTP `X-Powered-By`.
- Présence de l'en-tête `X-Content-Type-Options: nosniff`.
- Gestion des erreurs HTTP au format JSON.
- Centralisation de la configuration dans `config.js`.
- Stockage des secrets dans les variables d'environnement.
- Tests automatisés de sécurité.
- Limitation des requêtes (rate limiting) : configuration à confirmer.

### 2. Variables d'environnement

Exemple de configuration à adapter au fichier `config.js` :

```env
PORT=3000
APP_ENV=development
DB_FICHIER=./database.sqlite
API_KEY=your_api_key_here
```

| Variable   | Description                            |
| ---------- | -------------------------------------- |
| PORT       | Port du serveur HTTP                   |
| APP_ENV    | Environnement d'exécution              |
| DB_FICHIER | Chemin de la base SQLite               |
| API_KEY    | Clé de protection des routes sensibles |

Le fichier `.env` ne doit jamais être publié sur GitHub. Le fichier `.env.example` contient uniquement des valeurs d'exemple.

### 3. Routes protégées par clé API

| Méthode | Route          | Protection |
| ------- | -------------- | ---------- |
| DELETE  | /etudiants/:id | x-api-key  |

Le middleware `verifierCleApi` vérifie la présence et la validité de la clé avant l'exécution du contrôleur.

- Clé absente : 401 Unauthorized.
- Clé invalide : 403 Forbidden.
- Clé valide : exécution du contrôleur.

### 4. Exemples de requêtes et réponses

#### Exemple 1 — Erreur de validation (400)

Requête :

```http
POST /etudiants
Content-Type: application/json
```

```json
{
  "email": "email-invalide"
}
```

Réponse attendue :

```http
HTTP/1.1 400 Bad Request
```

Les données invalides sont refusées par le serveur.

#### Exemple 2 — Clé API manquante (401)

Requête :

```http
DELETE /etudiants/1
```

Réponse :

```http
HTTP/1.1 401 Unauthorized
```

```json
{
  "erreur": "Clé API manquante"
}
```

#### Exemple 3 — Trop de requêtes (429)

Envoi répété de requêtes vers une route soumise au rate limiting :

```http
GET /etudiants
```

Réponse attendue après dépassement du seuil :

```http
HTTP/1.1 429 Too Many Requests
```

Le seuil, la fenêtre temporelle et le corps de la réponse restent à confirmer selon la configuration réelle du middleware.

### 5. Limites connues

- Une clé API partagée ne permet pas d'identifier individuellement les utilisateurs.
- Une clé API compromise doit être remplacée.
- HTTPS doit être utilisé en production.
- Toutes les routes sensibles doivent être recensées et protégées.
- La limitation des requêtes doit être vérifiée.
- L'audit des dépendances ne garantit pas une sécurité absolue.

## 🔍 Audit des dépendances

Commandes utilisées :

```bash
npm audit
npm ls --depth=0
```

### Résultats de l'audit

| Indicateur                     | Résultat    |
| ------------------------------ | ----------- |
| Vulnérabilités faibles         | À compléter |
| Vulnérabilités modérées        | À compléter |
| Vulnérabilités élevées         | À compléter |
| Vulnérabilités critiques       | À compléter |
| Nombre total de vulnérabilités | À compléter |

## 📊 Tableau récapitulatif de sécurité

| Mesure                    | Solution                  | État        |
| ------------------------- | ------------------------- | ----------- |
| Validation des données    | Validation JavaScript     | Implémentée |
| Injection SQL             | Requêtes préparées        | Implémentée |
| Protection par clé API    | Middleware verifierCleApi | Implémentée |
| Variables d'environnement | Dotenv et config.js       | Implémentée |
| Masquage X-Powered-By     | Configuration HTTP        | Test réussi |
| Protection nosniff        | En-tête HTTP              | Test réussi |
| Erreur 400                | Validation                | Test réussi |
| Erreur 401                | Clé API absente           | Test réussi |
| Erreur 403                | Clé API invalide          | Implémentée |
| Erreur 404                | Gestion des erreurs       | Test réussi |
| Rate limiting             | Limitation des requêtes   | À vérifier  |
| Audit des dépendances     | npm audit                 | À compléter |

## 🧪 Tests automatisés

Les tests sont réalisés avec le module natif `node:test` et Supertest.

La base SQLite en mémoire permet d'isoler les données de test de la base principale.

Exécuter tous les tests :

```bash
node --test
```

Exécuter les tests de sécurité :

```bash
node --test tests/securite.test.js
```

### Derniers résultats disponibles

| Indicateur         | Nombre |
| ------------------ | -----: |
| Tests fonctionnels |     31 |
| Tests de sécurité  |      5 |
| Total              |     36 |
| Tests réussis      |     35 |
| Tests échoués      |      1 |

## 🎯 Objectif pédagogique

Ce projet permet de mettre en pratique le développement d'une API REST, l'architecture MVC, la gestion d'une base de données relationnelle, la sécurisation des endpoints et les tests automatisés.
