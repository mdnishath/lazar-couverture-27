# Lazar Couverture 27 — site

Site de **Lazar Couverture 27**, couvreur zingueur aux Andelys (27700) et dans l'Eure.
Next.js 16 (App Router, Turbopack), React 19, TypeScript strict, Tailwind CSS v4.

86 pages, toutes prerendues a la compilation. Aucune base de donnees, aucun CMS :
le contenu vit dans `src/content/`, ce qui rend chaque modification revisable en diff.

## Demarrer

```bash
npm install
cp .env.example .env.local   # puis renseigner les cles
npm run dev
```

`npm run build` compile la version de production, `npm start` la sert.

## Ou se trouve quoi

| Chemin | Role |
| --- | --- |
| `src/lib/site.ts` | **Source unique du NAP** (nom, adresse, telephone, horaires, note). Ne jamais reecrire ces valeurs ailleurs. |
| `src/content/services.ts` · `p1.ts` | Les prestations. `p1.ts` porte les six pages prioritaires, redigees au format capsule + detail + tableau. |
| `src/content/villes.ts` · `interventions.ts` | Communes couvertes et pages service x ville. |
| `src/content/guides.ts` | Guides de fond (prix au m2, aides, ardoise ou tuile...). |
| `src/content/photos.ts` | **Genere** par `prepare-photos.py`. Seule source de photos du site. Ne pas editer a la main. |
| `src/content/avis.ts` | Avis clients. Un avis n'est publie que si `verbatim: true`, c'est-a-dire si le texte exact a ete releve sur la fiche Google. |
| `src/components/schema/` | Donnees structurees JSON-LD (RoofingContractor, Service, FAQPage, BreadcrumbList...). |
| `src/components/LeadForm.tsx` | Formulaire de devis (widget du Leads CRM). |

## Photos et logo

Les images du site sont **exclusivement** des photos de chantier fournies par
l'entreprise. Aucune banque d'images. Le pipeline (`prepare-photos.py`, a la
racine du projet parent) renomme en slug SEO, recadre, redimensionne, ecrit les
metadonnees EXIF, puis regenere `src/content/photos.ts`.

`prepare-logo.py` part du logo fourni par l'entreprise et en tire `logo.png`,
`logo.webp`, les icones et `og.jpg`. Le logo n'est jamais redessine.

## Formulaires

Un seul formulaire, le widget du **Leads CRM** (mdnishath.com, source « lazarcouverture27.com ») :
`src/components/LeadForm.tsx` (emplacement + habillage) et `src/lib/site.ts` → `leads`
(cle publique, version du script, liste des prestations). Il est pose dans le heros de l'accueil, sur
/devis-gratuit, /contact et en bas des pages prestation, commune et intervention
(`src/components/CtaForm.tsx`, commune et prestation transmises avec la demande).

Chaque demande arrive dans le CRM, qui gere les notifications (e-mail, Telegram) et l'attribution.
Le script compte aussi les pages vues et les clics sur le numero (`data-call-where` sur chaque lien
`tel:`), sans cookie. Si le script ne charge pas, le numero s'affiche a la place du formulaire.
Aucune variable d'environnement n'est necessaire. `version` suit `LEADS_JS_VERSION` du CRM.

## A completer par l'entreprise

- Numero de TVA (ou mention de franchise) et assurance decennale, dans
  `src/app/mentions-legales/page.tsx`.
- Texte exact des avis Google, dans `src/content/avis.ts` (`verbatim: true`).
- Champ `experience` de chaque prestation : le constat de terrain, en une phrase.
