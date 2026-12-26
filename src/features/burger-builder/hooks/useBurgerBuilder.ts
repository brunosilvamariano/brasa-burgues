'use client';
import { useState } from 'react';
import { defaultSelection, ingredients } from '@/data/ingredients';
import type { Bread, Protein, Sauce, Extra, BurgerSelection } from '@/types/catalog';
export function useBurgerBuilder() {
  const [selection, setSelection] = useState<BurgerSelection>(defaultSelection),
    [step, setStep] = useState(0),
    [exploded, setExploded] = useState(false);
  const setBread = (bread: Bread) => setSelection((s) => ({ ...s, bread }));
  const setProtein = (protein: Protein) =>
    setSelection((s) => ({ ...s, protein, proteinCount: Math.max(1, s.proteinCount) }));
  const setProteinCount = (proteinCount: number) =>
    setSelection((s) => ({ ...s, proteinCount: Math.max(0, Math.min(2, proteinCount)) }));
  const setSauce = (sauce: Sauce) => setSelection((s) => ({ ...s, sauce }));
  const setExtra = (id: Extra, value: number) =>
    setSelection((s) => ({
      ...s,
      extras: { ...s.extras, [id]: Math.max(0, Math.min(ingredients[id].max, value)) },
    }));
  const reset = () => {
    setSelection({
      ...defaultSelection(),
      proteinCount: 0,
      extras: { cheddar: 0, bacon: 0, lettuce: 0, tomato: 0, 'red-onion': 0, pickles: 0 },
      sauce: 'none',
    });
    setStep(0);
    setExploded(false);
  };
  return {
    selection,
    step,
    setStep,
    exploded,
    setExploded,
    setBread,
    setProtein,
    setProteinCount,
    setSauce,
    setExtra,
    reset,
  };
}
export type BuilderModel = ReturnType<typeof useBurgerBuilder>;
