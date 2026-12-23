# Atelier Locosis

Site vitrine + back-office (CRM) — Next.js + Payload CMS + PostgreSQL.

## Dev local

```sh
cp .env.example .env
docker compose up -d          # Postgres (5433) + Mailpit (http://localhost:8025)
pnpm install
pnpm payload migrate
pnpm seed                     # données de démo + admin admin@locosis.local / changeme-locosis
pnpm dev                      # http://localhost:3000 — admin : /admin
```

Après modification d'une collection : `pnpm payload migrate:create <nom>` puis commit du fichier généré dans `src/migrations/`.

## Design system

`pnpm dev`, puis http://localhost:3000/design-system : tous les jetons et composants (page absente en production).

- `src/styles/tokens.css` : couleurs, typographie, espaces, ombres. Seul endroit où écrire une couleur brute.
- `src/styles/components/` : une feuille par composant, importée dans `src/styles/index.css` (l'ordre compte).
- `src/components/ui/` : composants d'interface. `layout/` : en-tête, pied de page, sections. `ornaments/` : motifs SVG. `home/` : sections de l'accueil.
- Surface sombre : ajouter la classe `on-dark`, les ornements s'adaptent.
- Nouveau composant : fichier dans `ui/`, feuille dans `styles/components/`, exemple dans `design-system/page.tsx`.

`pnpm test:int` vérifie les couleurs brutes, les jetons inconnus et les contrastes.

## Photos de clients

Les images jointes au formulaire vont dans la collection « Photos de clients » (`inquiry-files`), dans un dossier à part (`PRIVATE_MEDIA_DIR`, `media-private` par défaut), lisibles seulement une fois connecté à l'admin. Ne pas les reprendre dans « Médias », qui est public.

## Référencement

- `src/lib/seo.ts` : titres, descriptions, adresses canoniques, partage et données structurées. Toute nouvelle page passe par `pageMetadata()`.
- `src/lib/categories.ts` : titre et texte de chaque page de catégorie (`/realisations/categorie/…`).
- `src/app/robots.ts` et `sitemap.ts` : générés à partir du contenu publié.
- Un contrôle qui doit répondre 404 se place dans un `layout.tsx`, au-dessus du `loading.tsx` : sinon la page répond 200.
- `NEXT_PUBLIC_SITE_URL` est figée au build ; l'autre variante (avec ou sans `www`) y redirige.

À faire dans l'admin et chez Google :

1. Remplacer les réalisations de démonstration par de vraies photos, avec un résumé et un texte alternatif précis pour chacune.
2. Réglages du site : ville, email public, réseaux sociaux, image d'accueil, texte « À propos ».
3. [Search Console](https://search.google.com/search-console) : valider le domaine (DNS, ou code à coller dans les réglages), puis envoyer `sitemap.xml`.
4. Créer la fiche Google Business Profile de l'atelier et y mettre le lien du site.

Chaque réalisation et chaque costume a un bloc « Référencement » facultatif pour choisir son titre et sa description Google.

## Production (VPS)

Prérequis : Docker + plugin compose, DNS `A` du domaine (et `www`) vers l'IP du VPS.
L'app écoute sur `127.0.0.1:3100` ; le nginx de l'hôte fait le proxy + HTTPS (voir `deploy/nginx.conf`).

### Première mise en ligne

```sh
git clone <repo> locosis && cd locosis
cp .env.prod.example .env.prod
# Remplir .env.prod — secrets : openssl rand -hex 32
alias dc='docker compose -f docker-compose.prod.yml --env-file .env.prod'
dc up -d --build              # migrations appliquées automatiquement avant l'app
```

### Nginx + HTTPS

```sh
sudo cp deploy/nginx.conf /etc/nginx/sites-available/locosis   # remplacer exemple.fr
sudo ln -s /etc/nginx/sites-available/locosis /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d exemple.fr -d www.exemple.fr
```

### Accès admin au CRM

Un compte par personne. Mot de passe généré et affiché une seule fois :

```sh
dc run --rm -e ADMIN_EMAIL=frere@exemple.fr -e ADMIN_NAME="Prénom" migrate pnpm seed:admin
dc run --rm -e ADMIN_EMAIL=moi@exemple.fr   -e ADMIN_NAME="Noah"   migrate pnpm seed:admin
```

- Compte existant → ignoré. Réinitialiser : ajouter `-e ADMIN_RESET=1`.
- Mot de passe imposé : `-e ADMIN_PASSWORD=…` (12 caractères min.). Évite l'historique shell : préférer la génération.
- Ensuite chacun change son mot de passe dans `/admin` → compte. « Mot de passe oublié » marche si le SMTP est configuré.
- Données de démo (optionnel, premier lancement seulement) : `dc run --rm migrate pnpm seed`.

### Mise à jour

```sh
make update                   # git pull + rebuild + relance, puis nettoyage des anciennes images
make logs                     # suivre les logs de l'app
make ps                       # état des conteneurs
```

### Sauvegardes

`deploy/backup.sh` : dump Postgres + archives des photos (site et clients) dans `backups/`, rotation 14 jours.

```sh
crontab -e
0 3 * * * /chemin/vers/locosis/deploy/backup.sh
```

Restauration base : `gunzip -c backups/db-AAAA-MM-JJ.sql.gz | dc exec -T postgres psql -U locosis locosis`
Copier `backups/` hors du VPS de temps en temps (rsync, rclone…).

### Utile

```sh
dc logs -f app                # logs
dc ps                         # état
dc exec postgres psql -U locosis locosis
```
