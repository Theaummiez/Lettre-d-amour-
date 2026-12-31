# Une lettre

Site privé d’une lettre personnelle, construit avec Next.js (App Router), TypeScript et CSS Modules. Aucun stockage de données n’est utilisé : le code d’accès est vérifié sur le serveur et le texte de la lettre reste dans un module réservé au serveur.

## Installation locale

Prérequis : Node.js 20.9 ou supérieur et npm.

```bash
npm install
cp .env.example .env.local
```

Modifiez `.env.local` en définissant les valeurs de `SECRET_CODE` et `COOKIE_SECRET`. Démarrez ensuite le serveur local :

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000). Pour vérifier la version de production :

```bash
npm run build
npm start
```

## Variables d’environnement

| Variable | Description |
| --- | --- |
| `SECRET_CODE` | Code à saisir pour ouvrir la lettre. Il n’est utilisé que côté serveur. |
| `COOKIE_SECRET` | Clé aléatoire d’au moins 32 caractères, utilisée pour signer le cookie de session. |

Générez une clé avec `openssl rand -base64 32`. Le cookie est `httpOnly`, `sameSite=lax`, signé avec HMAC et limité à la session du navigateur. Il est marqué `secure` en production. Une réponse à un code incorrect est retardée de 500 ms. Ne commitez jamais `.env.local` ni aucune valeur secrète.

## GitHub privé

Créez un dépôt **privé** vide sur GitHub, puis associez-le au dépôt local et poussez la branche principale :

```bash
git add .
git commit -m "Créer le site de la lettre"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/NOM-DU-DEPOT.git
git push -u origin main
```

Remplacez l’URL par celle de votre dépôt privé. Le fichier `.env.example` est un modèle sans secret réel ; `.env.local` est ignoré par Git.

## Déploiement sur Vercel

1. Importez le dépôt privé depuis le tableau de bord Vercel et autorisez l’accès à ce dépôt.
2. Dans **Settings → Environment Variables**, ajoutez `SECRET_CODE` et `COOKIE_SECRET` pour les environnements souhaités.
3. Lancez le déploiement. Vercel détecte Next.js et utilise `npm run build`.
4. Après toute modification des variables, redéployez pour qu’elles soient prises en compte.

## Modifier le code ou la lettre

- Modifiez le code d’accès avec la variable `SECRET_CODE` dans `.env.local` en local ou dans Vercel en production.
- Le texte se trouve dans `src/lib/letter.ts`, un module `server-only`. Chaque entrée du tableau correspond à un paragraphe ; conservez les caractères et la ponctuation voulus.
- Les pages et styles sont dans `src/app/` : `page.tsx` et `page.module.css` pour la saisie, `lettre/page.tsx` et `lettre/page.module.css` pour la lettre.
