import { BASE_PRICE, ingredients, extraOrder } from '../data/ingredients.ts';
import type { BurgerSelection } from '../types/catalog.ts';
export function burgerPrice(s: BurgerSelection): number {
  return (
    BASE_PRICE +
    ingredients[s.protein].price * s.proteinCount +
    extraOrder.reduce((sum, id) => sum + ingredients[id].price * s.extras[id], 0) +
    (s.sauce === 'none' ? 0 : ingredients[s.sauce].price)
  );
}
export function money(cents: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);
}
export function describeBurger(s: BurgerSelection): string {
  return [
    ingredients[s.bread].name,
    `${s.proteinCount}× ${ingredients[s.protein].name}`,
    ...extraOrder
      .filter((id) => s.extras[id] > 0)
      .map((id) => `${s.extras[id]}× ${ingredients[id].name}`),
    s.sauce === 'none' ? 'Sem molho' : ingredients[s.sauce].name,
  ].join(' · ');
}
export function selectionKey(s: BurgerSelection): string {
  return `custom:${s.bread}:${s.protein}:${s.proteinCount}:${extraOrder.map((id) => s.extras[id]).join('-')}:${s.sauce}`;
}
export function normalizeSelection(
  value: unknown,
  { allowEmptyProtein = false }: { allowEmptyProtein?: boolean } = {},
): BurgerSelection | null {
  if (!value || typeof value !== 'object') return null;
  const s = value as Record<string, unknown>;
  if (
    !['sesame-top', 'brioche-top'].includes(String(s.bread)) ||
    !['smash-beef', 'chickpea-patty'].includes(String(s.protein)) ||
    !['house-sauce', 'herb-sauce', 'none'].includes(String(s.sauce)) ||
    !Number.isInteger(s.proteinCount) ||
    Number(s.proteinCount) < (allowEmptyProtein ? 0 : 1) ||
    Number(s.proteinCount) > 2 ||
    !s.extras ||
    typeof s.extras !== 'object'
  )
    return null;
  const extras = {} as BurgerSelection['extras'];
  for (const id of extraOrder) {
    const count = (s.extras as Record<string, unknown>)[id];
    if (!Number.isInteger(count) || Number(count) < 0 || Number(count) > ingredients[id].max)
      return null;
    extras[id] = Number(count);
  }
  return {
    bread: s.bread as BurgerSelection['bread'],
    protein: s.protein as BurgerSelection['protein'],
    proteinCount: Number(s.proteinCount),
    sauce: s.sauce as BurgerSelection['sauce'],
    extras,
  };
}
