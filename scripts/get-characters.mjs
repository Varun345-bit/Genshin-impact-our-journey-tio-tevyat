// Run "npm run characters" after updating genshin-db.
import { writeFileSync } from "node:fs";
import genshindb from "genshin-db";

const all = genshindb.characters("names", { matchCategories: true, verboseCategories: true });
const out = all.filter((c) => c.region).map((c) => ({
  name: c.name,
  region: c.region,
  element: c.elementText,
  weapon: c.weaponText,
  title: c.title ?? "",
  description: c.description ?? "",
  rarity: c.rarity,
  // Several addresses for each picture: the page uses the first one that loads.
  icons: [
    c.images?.mihoyo_icon,
    c.images?.filename_icon && `https://enka.network/ui/${c.images.filename_icon}.png`,
    c.images?.filename_icon && `https://gi.yatta.moe/assets/UI/${c.images.filename_icon}.png`,
    c.images?.hoyowiki_icon,
  ].filter(Boolean),
  splashes: [
    c.images?.filename_gachaSplash && `https://gi.yatta.moe/assets/UI/${c.images.filename_gachaSplash}.png`,
    c.images?.filename_gachaSplash && `https://enka.network/ui/${c.images.filename_gachaSplash}.png`,
    c.images?.cover1,
  ].filter(Boolean),
}));
writeFileSync("app/data/characters.json", JSON.stringify(out, null, 1));
console.log(`Saved ${out.length} characters`);
