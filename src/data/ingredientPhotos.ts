/** Photo cutouts share their sheets so the browser downloads each sheet once. */
export interface IngredientPhoto {
  src: string;
  y: number;
  height: number;
  visible: number;
}
const hero = '/images/hero/burger-layers.webp';
const base = '/images/ingredients/photographic-base.webp';
const toppings = '/images/ingredients/photographic-toppings.webp';
export const ingredientPhotos: Record<string, IngredientPhoto> = {
  'brioche-bottom': { src: hero, y: 1289, height: 239, visible: 94 },
  'sesame-top': { src: hero, y: 10, height: 347, visible: 150 },
  'brioche-top': { src: base, y: 12, height: 343, visible: 150 },
  'smash-beef': { src: hero, y: 743, height: 156, visible: 60 },
  'chickpea-patty': { src: base, y: 401, height: 268, visible: 85 },
  cheddar: { src: hero, y: 555, height: 188, visible: 38 },
  bacon: { src: base, y: 703, height: 231, visible: 36 },
  lettuce: { src: base, y: 974, height: 245, visible: 32 },
  tomato: { src: base, y: 1262, height: 259, visible: 36 },
  'red-onion': { src: toppings, y: 226, height: 206, visible: 26 },
  pickles: { src: toppings, y: 597, height: 175, visible: 32 },
  'house-sauce': { src: toppings, y: 948, height: 142, visible: 22 },
  'herb-sauce': { src: toppings, y: 1243, height: 129, visible: 22 },
};
