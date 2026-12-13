/**
 * Images de partage (Open Graph) au format 1200 x 630.
 *
 * Les photos de chantier sont en majorite verticales (1200 x 1600, 900 x 1600) :
 * servies telles quelles en og:image, Facebook et WhatsApp les recadrent au
 * hasard et les audits les signalent comme trop petites. Ce script tire de
 * chaque photo assez large (>= OG_MIN_LARGEUR, voir src/lib/seo.ts) un
 * recadrage 1200 x 630 dans public/og/<meme nom>.jpg. Les photos plus etroites
 * ne sont pas agrandies : leurs pages gardent og.jpg (logo + chantier).
 *
 * Usage : node scripts/og-images.mjs   (a relancer quand photos.ts change)
 */
import { readFileSync, mkdirSync, existsSync } from "node:fs";
import { join, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const racine = join(dirname(fileURLToPath(import.meta.url)), "..");
const OG_MIN_LARGEUR = 1170; // meme seuil que src/lib/seo.ts

const source = readFileSync(join(racine, "src/content/photos.ts"), "utf8");
const photos = [...source.matchAll(/src:\s*"([^"]+)",\s*width:\s*(\d+),\s*height:\s*(\d+)/g)].map((m) => ({
  src: m[1],
  width: Number(m[2]),
  height: Number(m[3]),
}));

/**
 * Cadrage vertical choisi a l'oeil (0 = haut, 1 = bas) quand le recadrage
 * automatique coupe le sujet : centre de la bande 1200 x 630 retenue.
 */
const CADRAGE = {
  "couvreur-toiture-ardoise-maison-de-maitre-eure-27.jpg": 0.42,
  "ecran-sous-toiture-contre-lattes-renovation-eure-27.jpg": 0.6,
};

const sortie = join(racine, "public/og");
mkdirSync(sortie, { recursive: true });

let faits = 0;
for (const p of photos) {
  if (p.width < OG_MIN_LARGEUR) continue;
  const cible = join(sortie, basename(p.src));
  if (existsSync(cible) && !process.argv.includes("--force")) continue;
  const image = sharp(join(racine, "public", p.src)).rotate();
  const centre = CADRAGE[basename(p.src)];
  if (centre !== undefined) {
    const h = Math.round((1200 * p.height) / p.width);
    const top = Math.max(0, Math.min(h - 630, Math.round(centre * h - 315)));
    image.resize(1200, h).extract({ left: 0, top, width: 1200, height: 630 });
  } else {
    // `attention` garde la zone la plus detaillee (le couvreur, la toiture)
    // plutot qu'une bande de ciel au centre geometrique.
    image.resize(1200, 630, { fit: "cover", position: sharp.strategy.attention });
  }
  await image.jpeg({ quality: 80, mozjpeg: true }).toFile(cible);
  faits++;
  console.log("og", basename(p.src));
}
console.log(`${faits} image(s) ecrite(s), ${photos.length} photo(s) lue(s)`);
