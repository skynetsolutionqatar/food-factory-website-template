export const img = {
  logo: "/images/logo-purefield-white.png",
  puff1: "/images/puff-1.png",
  puff2: "/images/puff-2.png",
  bowl: "/images/bowl-puffs.png",
  superPuffs: "/images/super-puffs-chili.webp",
  chefPuffs: "/images/chef-puffs-ketchup.webp",
  blazePuffs: "/images/blaze-puffs-hot-cheese.webp",
  roosties: "/images/roosties-chicken.webp",
} as const;

export type Pack = { src: string; alt: string };

export const packs = {
  superPuffs: { src: img.superPuffs, alt: "Super Puffs Hot Chili Flavour pack" },
  chefPuffs: { src: img.chefPuffs, alt: "Chef Puffs Tomato Ketchup Flavour pack" },
  blazePuffs: { src: img.blazePuffs, alt: "Blaze Puffs Spicy Cheddar Hot Cheese pack" },
  roosties: { src: img.roosties, alt: "Roosties Savory Roasted Chicken pack" },
} satisfies Record<string, Pack>;

export const flavours = [
  { id: "super-puffs", name: "Super Puffs", line: "Hot chili", pack: packs.superPuffs, bar: "border-chili", tilt: -6 },
  { id: "chef-puffs", name: "Chef Puffs", line: "Tomato ketchup", pack: packs.chefPuffs, bar: "border-ketchup", tilt: 3 },
  { id: "blaze-puffs", name: "Blaze Puffs", line: "Spicy cheddar hot cheese", pack: packs.blazePuffs, bar: "border-hot-cheese", tilt: 6 },
] as const;

export const chapters = [
  { id: "ch1", num: "01", label: "The start" },
  { id: "ch2", num: "02", label: "Coming home" },
  { id: "ch3", num: "03", label: "The factory" },
  { id: "ch4", num: "04", label: "The flavours" },
  { id: "ch5", num: "05", label: "Your turn" },
] as const;
