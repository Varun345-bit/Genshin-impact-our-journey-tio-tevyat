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
  splash: c.images?.filename_gachaSplash ? `https://enka.network/ui/${c.images.filename_gachaSplash}.png` : "",
  image: c.images?.mihoyo_icon || c.images?.hoyowiki_icon || "",
}));
writeFileSync("app/data/characters.json", JSON.stringify(out, null, 1));
console.log(`Saved ${out.length} characters`);
