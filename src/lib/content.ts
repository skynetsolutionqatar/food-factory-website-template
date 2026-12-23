// next/image does not add basePath to string sources
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const img = {
  logo: `${base}/images/logo-purefield-white.png`,
  puff: `${base}/images/puff-2.png`,
  bowl: `${base}/images/bowl-puffs.png`,
  superPuffs: `${base}/images/super-puffs-chili.webp`,
  chefPuffs: `${base}/images/chef-puffs-ketchup.webp`,
  blazePuffs: `${base}/images/blaze-puffs-hot-cheese.webp`,
  roosties: `${base}/images/roosties-chicken.webp`,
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
  { id: "ch1", num: "01", label: "The idea" },
  { id: "ch2", num: "02", label: "The crunch" },
  { id: "ch3", num: "03", label: "The factory" },
  { id: "ch4", num: "04", label: "The flavours" },
  { id: "ch5", num: "05", label: "Your turn" },
] as const;

/** Invented sample retailers; replace with the client's real stockists. */
export const retailers = [
  { id: "daily-basket", name: ["Daily", "Basket"], color: "text-brand-red" },
  { id: "green-cart", name: ["Green", "Cart"], color: "text-leaf" },
  { id: "corner-stop", name: ["Corner", "Stop"], color: "text-ketchup" },
  { id: "star-mart", name: ["Star", "Mart"], color: "text-hot-cheese" },
] as const;

export type Retailer = (typeof retailers)[number];
