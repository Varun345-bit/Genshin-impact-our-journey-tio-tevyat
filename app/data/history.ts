// who: which twins are still shown beside the timeline ("both", "aether" or "awake")
export const history: {
  title: string; when: string; art: string; arts?: string[]; more?: string[]; color: string; who: string;
  text: string; points: string[]; nations?: [string, string][];
}[] = [
  { title: "The Old World", when: "Over 2,000 years before heaven", art: "era-oldworld", color: "#5eead4", who: "both",
    text: "Dragons rule. Seven Sovereigns, one for each element, serve under their king Nibelung.",
    points: ["Nibelung raises three moons and leaves three Moon Goddesses to watch over the world.", "Irminsul first sprouts in Apep's green Sumeru.", "All life traces back to the Primordial Sea."] },
  { title: "Heaven Descends", when: "When the Doves Held Branches", art: "principles", color: "#f5d47a", who: "both",
    text: "The Heavenly Principles arrive and make four Shades to fight the Sovereigns.",
    points: ["Forty years later the dragons fall and their Authorities are taken.", "A False Sky closes Teyvat off from the stars.", "Irminsul is remade to record the world and decide its fate."] },
  { title: "The Unified Civilization", when: "400 years after heaven", art: "era-unified", color: "#86efac", who: "both",
    text: "Humanity makes a covenant with heaven, and angels guide its cities.",
    points: ["Arcadia, Sal Vindagnyr, Lang-Gan, Ys and Hyperborea flourish.", "People can hear Celestia directly.", "Pride grows, and cities that defy heaven are destroyed."] },
  { title: "The War of Funerary Flame", when: "About 6,000 years ago", art: "era-war", color: "#c4b5fd", who: "both",
    text: "Nibelung returns with Abyssal power and makes war on heaven.",
    points: ["Two moons are shattered and the third is flung beyond the sky.", "Celestial Nails fall, burying whole nations in snow, sand and sea.", "The angels are cursed and dwindle into the Seelie."] },
  { title: "The Archon War", when: "6,000 to 2,000 years ago", art: "war-liyue", arts: ["war-liyue", "war-mondstadt", "war-inazuma"], more: ["war-mondstadt", "war-inazuma"], color: "#fdba74", who: "both",
    text: "Seven seats open in Celestia, and the gods fight for them.",
    points: ["The winners receive a Gnosis and become The Seven."],
    nations: [["mondstadt", "The storm god falls and Barbatos rises."], ["liyue", "Rex Lapis seals the sea monsters and founds Liyue Harbor."], ["inazuma", "Ei slays Orobashi, and Makoto rules."], ["sumeru", "Rainforest and desert grow under two rulers."], ["fontaine", "Remuria sinks, and Egeria takes the throne."], ["natlan", "Xbalanque slays the Pyro Dragon."], ["snezhnaya", "The Belyi Tsar becomes the first Cryo Archon."]] },
  { title: "Two Travelers Fall", when: "Just over 500 years ago", art: "era-travelers", more: ["twins"], color: "#93c5fd", who: "both",
    text: "Twins crossing the stars crash into Teyvat and are separated.",
    points: ["One twin wakes first and searches for the other.", "In Khaenri'ah, King Irmin names that twin his heir.", "The king's hunger for Abyssal power leads his nation toward ruin."] },
  { title: "The Cataclysm", when: "500 years ago", art: "khaenriah", color: "#fca5a5", who: "aether",
    text: "Monsters pour from the Abyss, heaven destroys Khaenri'ah, and the world burns.",
    points: ["Archons fall, and new ones must take their place.", "The people of Khaenri'ah are cursed.", "As the twins try to leave, Asmoday stops them. Lumine is taken and Aether sleeps."] },
  { title: "The Traveler Wakes", when: "Today", art: "hero", color: "#fde68a", who: "awake",
    text: "Aether wakes alone, his power sealed, in a world he does not know.",
    points: ["He saves a drowning Paimon, who becomes his guide.", "Together they set out to question the Seven Archons.", "The road begins in Mondstadt."] },
];
