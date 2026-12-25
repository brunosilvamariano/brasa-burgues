export type Category = 'burgers' | 'combos' | 'sides' | 'drinks';
export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  image: string;
  alt: string;
  badge?: string;
}
export type Bread = 'sesame-top' | 'brioche-top';
export type Protein = 'smash-beef' | 'chickpea-patty';
export type Sauce = 'house-sauce' | 'herb-sauce' | 'none';
export type Extra = 'cheddar' | 'bacon' | 'lettuce' | 'tomato' | 'red-onion' | 'pickles';
export interface BurgerSelection {
  bread: Bread;
  protein: Protein;
  proteinCount: number;
  extras: Record<Extra, number>;
  sauce: Sauce;
}
export interface Ingredient {
  id: string;
  name: string;
  image: string;
  price: number;
  max: number;
  offset: number;
}
export interface CartEntry {
  key: string;
  productId?: string;
  selection?: BurgerSelection;
  quantity: number;
}
export interface CartItem extends CartEntry {
  name: string;
  description: string;
  image: string;
  price: number;
}
