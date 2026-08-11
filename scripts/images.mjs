/* ============================================================
   Génère les variantes responsives du moodboard.

   Les originaux font 1122 à 1536 px de large. Servis tels quels
   à un téléphone de 390 px, c'est environ dix fois trop de
   pixels pour l'écran. On produit deux tailles intermédiaires
   et on laisse le navigateur choisir via srcset.

   Usage : npm run images
   ============================================================ */

import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const SRC = 'public/moodboard';
const WIDTHS = [480, 900];
const QUALITY = 72;

const files = (await readdir(SRC)).filter(
  (f) => f.endsWith('.webp') && !/-\d+w\.webp$/.test(f)
);

let before = 0;
let after = 0;

for (const file of files) {
  const path = join(SRC, file);
  const base = file.replace(/\.webp$/, '');
  const meta = await sharp(path).metadata();
  before += (await stat(path)).size;

  for (const w of WIDTHS) {
    // Ne jamais agrandir : une variante plus large que l'original
    // ne fait qu'ajouter du poids sans ajouter de détail.
    if (meta.width <= w) continue;
    const out = join(SRC, `${base}-${w}w.webp`);
    await sharp(path).resize({ width: w }).webp({ quality: QUALITY }).toFile(out);
    after += (await stat(out)).size;
    console.log(`${base}-${w}w.webp  ${Math.round((await stat(out)).size / 1024)} ko`);
  }
}

const ko = (n) => Math.round(n / 1024);
console.log(`\noriginaux : ${ko(before)} ko · variantes générées : ${ko(after)} ko`);
