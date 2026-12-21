const P = (id, brand, name, category, price, mrp, emoji, color, variants, variantLabel = 'Variant') =>
  ({ id, brand, name, category, price, mrp, emoji, color, variants, variantLabel });

export const CATEGORIES = ['All', 'Rocks', 'Salvage', 'Wearables', 'Gadgets'];

export const products = [
  P(1, 'Lunar Labs', 'Moon dust jar', 'Rocks', 499, 899, '🌑', '#FFD23F', ['50g', '100g', '250g'], 'Size'),
  P(2, 'Lunar Labs', 'Meteorite slice', 'Rocks', 2499, 3999, '☄️', '#FF9EC4', ['Small', 'Medium', 'Large'], 'Size'),
  P(3, 'Salvage Co.', 'Satellite dish planter', 'Salvage', 1799, 2299, '📡', '#B79CFF', ['Matte', 'Rust'], 'Finish'),
  P(4, 'Salvage Co.', 'Rocket fin bookend', 'Salvage', 1299, 1999, '🚀', '#5AD7FF', ['Single', 'Pair'], 'Pack'),
  P(5, 'Orbit Wear', 'Zero-G hoodie', 'Wearables', 2199, 3499, '🧥', '#9BE8B0', ['S', 'M', 'L', 'XL'], 'Size'),
  P(6, 'Orbit Wear', 'Mission patch cap', 'Wearables', 699, 999, '🧢', '#FFFFFF', ['Black', 'Sand'], 'Colour'),
  P(7, 'Orbit Wear', 'Moon boot slides', 'Wearables', 1499, 2499, '👟', '#FFD23F', ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'], 'Size'),
  P(8, 'Dead Pixel', 'Retro signal radio', 'Gadgets', 3299, 4999, '📻', '#5AD7FF', ['Walnut', 'Silver'], 'Finish'),
  P(9, 'Dead Pixel', 'Hologram desk lamp', 'Gadgets', 1199, 1999, '💡', '#FF9EC4', ['Warm', 'Cool'], 'Light'),
  P(10, 'Salvage Co.', 'Space junk mystery box', 'Salvage', 899, 1499, '🎁', '#B79CFF', ['Small box', 'Big box'], 'Box'),
  P(11, 'Salvage Co.', 'Capsule window clock', 'Salvage', 1599, 2199, '🕰️', '#9BE8B0', ['Brass', 'Steel'], 'Metal'),
  P(12, 'Lunar Labs', 'Mars soil seed kit', 'Rocks', 399, 649, '🪴', '#FFFFFF', ['Basil', 'Mint', 'Chilli'], 'Seeds'),
  P(13, 'Dead Pixel', 'Cassette star map', 'Gadgets', 5499, 7999, '🗺️', '#FFD23F', ['Northern sky', 'Southern sky'], 'Sky'),
];

export const getProduct = (id) => products.find((p) => p.id === id);
