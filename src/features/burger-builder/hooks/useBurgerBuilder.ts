'use client';
import { useEffect, useState } from 'react';
import { defaultSelection, ingredients } from '@/data/ingredients';
import { products } from '@/data/catalog';
import { normalizeSelection } from '@/lib/pricing';
import type { Bread, Protein, Sauce, Extra, BurgerSelection } from '@/types/catalog';
const DRAFT_STORAGE = 'brasa47-builder-v1';
export function useBurgerBuilder() {
  const [selection, setSelection] = useState<BurgerSelection>(defaultSelection),
    [step, setStep] = useState(0),
    [exploded, setExploded] = useState(false),
    [drinkId, setDrinkId] = useState(''),
    [restored, setRestored] = useState(false);

  // Begin with bread on both the server and first client render, then restore
  // only a validated draft. The cart has its own storage and is never modified.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE);
      if (raw && raw.length < 5000) {
        const draft = JSON.parse(raw);
        if (draft?.version === 1) {
          const saved = normalizeSelection(draft.selection, { allowEmptyProtein: true });
          if (saved) {
            setSelection(saved);
            if (Number.isInteger(draft.step) && draft.step >= 0 && draft.step <= 3) {
              setStep(draft.step);
            }
            if (
              products.some(
                (product) => product.category === 'drinks' && product.id === draft.drinkId,
              )
            ) {
              setDrinkId(draft.drinkId);
            }
          }
        }
      }
    } catch {
      // Storage may be unavailable or contain an invalid draft; fresh bread still works.
    }
    setRestored(true);
  }, []);
  useEffect(() => {
    if (!restored) return;
    try {
      localStorage.setItem(DRAFT_STORAGE, JSON.stringify({ version: 1, selection, step, drinkId }));
    } catch {
      // Browsing and choosing ingredients remain available without persistence.
    }
  }, [restored, selection, step, drinkId]);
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
    setSelection(defaultSelection());
    setStep(0);
    setExploded(false);
    setDrinkId('');
  };
  return {
    selection,
    step,
    setStep,
    exploded,
    setExploded,
    drinkId,
    setDrinkId,
    setBread,
    setProtein,
    setProteinCount,
    setSauce,
    setExtra,
    reset,
  };
}
export type BuilderModel = ReturnType<typeof useBurgerBuilder>;
