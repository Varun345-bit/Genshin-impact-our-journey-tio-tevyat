// A paper page is drawn as thin upright strips, each turned a little more than the last,
// so it bends instead of swinging like a flat card.
const STRIPS = 10;
const BEND = 75; // degrees: higher bends the page more

type Curl = { box: HTMLDivElement; strips: HTMLDivElement[] };
const active = new WeakMap<HTMLElement, Curl>();

function build(sheet: HTMLElement): Curl {
  const width = sheet.offsetWidth;
  const height = sheet.offsetHeight;
  const slice = width / STRIPS;
  const box = document.createElement("div");
  box.className = "curl";
  const strips: HTMLDivElement[] = [];
  let parent: HTMLElement = box;

  for (let i = 0; i < STRIPS; i++) {
    const strip = document.createElement("div");
    strip.className = "strip";
    strip.style.width = `${slice + 0.8}px`; // slight overlap hides the joins
    if (i) strip.style.left = `${slice}px`;
    // Each side of a strip shows its own slice of a copy of the page.
    [...sheet.querySelectorAll<HTMLElement>(":scope > .face")].forEach((face, back) => {
      const side = document.createElement("div");
      side.className = back ? "side rear" : "side";
      const copy = face.cloneNode(true) as HTMLElement;
      copy.querySelectorAll("video").forEach((v) => {
        const still = document.createElement("img");
        still.src = v.poster;
        v.replaceWith(still);
      });
      copy.style.width = `${width}px`;
      copy.style.height = `${height}px`;
      copy.style.left = `${-(back ? STRIPS - 1 - i : i) * slice}px`;
      side.appendChild(copy);
      strip.appendChild(side);
    });
    parent.appendChild(strip);
    parent = strip;
    strips.push(strip);
  }
  sheet.after(box);
  return { box, strips };
}

/** Bends a sheet part-way through its turn. t runs from 0 (right side) to 1 (left side). */
export function curl(sheet: HTMLElement, t: number) {
  let current = active.get(sheet);
  if (t <= 0.001 || t >= 0.999) {
    current?.box.remove();
    active.delete(sheet);
    sheet.style.visibility = "";
    return;
  }
  if (!current) {
    current = build(sheet);
    active.set(sheet, current);
    sheet.style.visibility = "hidden";
  }
  const lift = Math.sin(t * Math.PI);
  let before = 0;
  current.strips.forEach((strip, i) => {
    // The outer edge trails behind the spine.
    const angle = Math.min(0, Math.max(-180, -180 * t + BEND * lift * (i / (STRIPS - 1) - 0.35)));
    strip.style.transform = `rotateY(${angle - before}deg)`;
    strip.style.setProperty("--dim", String(Math.abs(Math.sin((angle * Math.PI) / 180)) * 0.32));
    before = angle;
  });
}
