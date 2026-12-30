/* eslint-disable @next/next/no-img-element */
// Things lying on the desk around the journal. Positions are in book.css (.table-stuff).
const things: [string, string][] = [
  ["map", "/desk/map.webp"],
  ["flower one", "/desk/inteyvat.png"],
  ["flower two", "/desk/inteyvat.png"],
  ["shot first", "/art/hero.webp"],
  ["shot second", "/art/twins.webp"],
  ["feather", "/particles/feather.png"],
 ];

export default function Table() {
  return (
    <div className="table-stuff" aria-hidden>
      {things.map(([name, src]) => <img key={name} className={name} src={src} alt="" />)}
      <span className="candle" />
    </div>
  );
}
