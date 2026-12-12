# Déploiement de DW Finance

## 1. Frontend GitHub Pages
Dans GitHub : Settings → Pages → Build and deployment → Deploy from a branch → `main` → `/(root)` → Save.
Le site sera servi à l'adresse du dépôt GitHub Pages.

## 2. Backend Cloudflare Worker
Depuis le dossier `backend` :
```bash
npm install
npx wrangler deploy
``
Le fichier `wrangler.toml` déclare le Worker `dw-finance-api`.

Configurer les secrets du Worker sans les committer :
```bash
npx wrangler secret put DATABASE_URL
npx wrangler secret put JWT_SECRET
``
- `DATABASE_URL` : chaîne de connexion PostgreSQL Neon en mode pooled, base `dw_finance`.
- `JWT_SECRET` : secret aléatoire long (au moins 32 octets).
- `APP_ORIGIN` : origine GitHub Pages, actuellement `https://amosceaf.github.io`.

## 3. Connecter le frontend
Après déploiement du Worker, ouvrir `assets/config.js` et définir :
```js
window.DW_CONFIG = { API_URL: "https://dw-finance-api.<sous-domaine>.workers.dev" };
```
Ne jamais mettre la chaîne Neon ni le secret JWT dans le frontend.

## 4. Base de données
Le schéma initial se trouve dans `database/migrations/001_initial_schema.sql`.
Il a été appliqué au projet Neon DW Finance. La devise est XOF et la première version est sans TVA ni taxes.

## 5. Vérifications après déploiement
- `GET /api/health`
- Création d'un compte d'essai
- Connexion et restauration de session
- Création d'un client
- Ajout d'une recette puis d'une dépense
- Vérification du solde et des transactions dans Neon
