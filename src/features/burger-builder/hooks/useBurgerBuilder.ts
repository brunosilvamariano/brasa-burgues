'use client';
import { useState } from 'react';
import { defaultSelection, ingredients } from '@/data/ingredients';
import type { Bread, Protein, Sauce, Extra, BurgerSelection } from '@/types/catalog';
export function useBurgerBuilder() {
  const [selection, setSelection] = useState<BurgerSelection>(defaultSelection),
    [step, setStep] = useState(0),
    [exploded, setExploded] = useState(false);
  const setBread = (bread: Bread) => setSelection((s) => ({ ...s, bread }));
  const setProtein = (protein: Protein) => setSelection((s) => ({ ...s, protein }));
  const setProteinCount = (proteinCount: number) =>
    setSelection((s) => ({ ...s, proteinCount: Math.max(1, Math.min(2, proteinCount)) }));
  const setSauce = (sauce: Sauce) => setSelection((s) => ({ ...s, sauce }));
  const setExtra = (id: Extra, value: number) =>
    setSelection((s) => ({
      ...s,
      extras: { ...s.extras, [id]: Math.max(0, Math.min(ingredients[id].max, value)) },
    }));
  const reset = () => {
    setSelection(defaultSelection());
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
