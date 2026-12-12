# DW Finance

Application SaaS de gestion financière pour les entreprises en Côte d'Ivoire.

## Architecture
- Frontend statique responsive : GitHub Pages.
- API backend : Cloudflare Workers (Hono).
- Base de données : PostgreSQL sur Neon.
- Monnaie : FCFA (XOF). Première version sans TVA ni taxes.

## Déploiement
1. Publier la racine du dépôt avec GitHub Pages.
2. Dans `backend/`, installer les dépendances puis déployer le Worker avec Wrangler.
3. Configurer les secrets Worker : `DATABASE_URL`, `JWT_SECRET`, `APP_ORIGIN`.
4. Définir l'URL de l'API dans `assets/config.js`.

Ne jamais placer `DATABASE_URL` ou `JWT_SECRET` dans le frontend.
