// J.V. Creations - gallery data. The 18 real cakes Jazmine sent, categorized for a
// filterable gallery. `slug` matches the optimized image at src/assets/gallery/<slug>.jpeg.
// Tags drive filtering: vintage | character | novelty | baby-shower | birthday | milestone | tiered | wedding

export type CakeTag =
  | "vintage" | "character" | "novelty" | "baby-shower"
  | "birthday" | "milestone" | "tiered" | "wedding";

export interface GalleryItem {
  slug: string;        // src/assets/gallery/<slug>.jpeg
  title: string;
  tags: CakeTag[];
  note?: string;
}

export const gallery: GalleryItem[] = [
  { slug: "winnie-the-pooh-oh-baby", title: "Winnie the Pooh 'Oh Baby'", tags: ["character", "baby-shower"], note: "Sculpted honey pot, woodgrain, moss" },
  { slug: "vintage-pink-heart", title: "Vintage Pink Heart", tags: ["vintage", "birthday"], note: "Rosette border, 'Happy Birthday'" },
  { slug: "stitch", title: "Stitch", tags: ["character", "birthday"] },
  { slug: "dragon-ball-z", title: "Dragon Ball Z", tags: ["character", "birthday"], note: "Sheet cake, edible image + dragon balls" },
  { slug: "cow-print-first-birthday", title: "Cow Print First Birthday", tags: ["tiered", "birthday"], note: "2-tier, rosette base, calf topper" },
  { slug: "cinnamoroll", title: "Cinnamoroll", tags: ["character", "vintage", "tiered"], note: "Mint + pink lambeth, bows & swags" },
  { slug: "rip-30-black-heart", title: "'RIP 30' Black Heart", tags: ["novelty", "vintage"], note: "All-black lambeth, milestone humor" },
  { slug: "unicorn-mila", title: "Unicorn 'Mila'", tags: ["character", "tiered", "birthday"], note: "Pastel 2-tier, fondant unicorn + rainbow" },
  { slug: "farm-eduardo", title: "Farm 'Eduardo'", tags: ["tiered", "birthday"], note: "2-tier, barn + animals + cow print" },
  { slug: "pink-vintage-lambeth", title: "Pink Vintage Lambeth", tags: ["vintage"], note: "Bows, pearls, piped flowers" },
  { slug: "shrek-beware-ogre", title: "Shrek 'Beware Ogre'", tags: ["character", "novelty", "birthday"] },
  { slug: "little-dino-baby-shower", title: "Little Dino Baby Shower", tags: ["baby-shower", "vintage"], note: "Sage/blue vintage + gingham plaque" },
  { slug: "sweet-sixteen-brianna", title: "Sweet Sixteen 'Brianna'", tags: ["milestone", "tiered"], note: "3-tier, rosette base + fresh florals" },
  { slug: "dr-pepper-heart", title: "Dr Pepper Heart", tags: ["novelty", "vintage"], note: "Maroon + cream lambeth, edible logo" },
  { slug: "cream-vintage-lambeth", title: "Cream Vintage Lambeth", tags: ["vintage"], note: "Pastel piped florals" },
  { slug: "just-married-heart", title: "'Just Married' Heart", tags: ["wedding", "vintage"], note: "Ivory, hand-piped script" },
  { slug: "harry-potter", title: "Harry Potter", tags: ["character", "birthday"], note: "Sorting hat, snitch, wand, gold splatter" },
  { slug: "ivory-rosette-pearls", title: "Ivory Rosette & Pearls", tags: ["vintage", "wedding"], note: "Cream rosettes, leaves, pearl swags" },
];

// Category counts: vintage 8 | character 6 | novelty 3 | baby-shower 3 | birthday 7 | milestone 1 | tiered 5 | wedding 2
