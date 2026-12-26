'use client';
import { useRef, useState } from 'react';
import { useBurgerBuilder } from '../hooks/useBurgerBuilder';
import { BurgerPreview } from './BurgerPreview';
import { DrinkPicker } from './DrinkPicker';
import { IngredientPicker } from './IngredientPicker';
import { products } from '@/data/catalog';
import { builderSteps, ingredients, extraOrder, BASE_PRICE } from '@/data/ingredients';
import { burgerPrice, money } from '@/lib/pricing';
import { useCart } from '@/features/cart/CartProvider';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/animations/Reveal';
import styles from '../styles/BurgerBuilder.module.css';
export function BurgerBuilder() {
  const model = useBurgerBuilder(),
    { selection, step, setStep, exploded, setExploded, reset } = model;
  const { addCustom, addProduct } = useCart();
  const [drinkId, setDrinkId] = useState('');
  const drinks = products.filter((product) => product.category === 'drinks');
  const drink = drinks.find((product) => product.id === drinkId);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabList = useRef<HTMLDivElement>(null);
  const price = burgerPrice(selection) + (drink?.price ?? 0);
  function navigate(index: number) {
    const next = (index + builderSteps.length) % builderSteps.length;
    setStep(next);
    tabs.current[next]?.focus({ preventScroll: true });
    if (window.matchMedia('(max-width: 800px)').matches) {
      tabList.current?.scrollIntoView({
        block: 'start',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
    }
  }
  return (
    <section id="montador" className={styles.section} aria-labelledby="builder-title">
      <div className="container">
        <Reveal>
          <div className={styles.heading}>
            <div>
              <p className="eyebrow">Monte o seu</p>
              <h2 id="builder-title" className="section-title">
                Agora, o chef
                <br />é <span>você.</span>
              </h2>
            </div>
            <p>
              Escolha cada camada, acompanhe sua criação e dê o seu toque. O melhor ingrediente é a
              sua vontade.
            </p>
          </div>
        </Reveal>
        <div className={styles.layout}>
          <div className={styles.stage}>
            <BurgerPreview selection={selection} exploded={exploded} />
            <div className={styles.stageActions}>
              <button aria-pressed={exploded} onClick={() => setExploded(!exploded)}>
                <Icon name="layers" size={18} />
                {exploded ? 'Juntar camadas' : 'Separar camadas'}
              </button>
              <button
                onClick={() => {
                  reset();
                  setDrinkId('');
                }}
              >
                <Icon name="rotate-ccw" size={17} /> Começar de novo
              </button>
            </div>
            <div className={styles.recipe} aria-label="Ingredientes selecionados">
              <span className={styles.recipeTitle}>SEU BRASA, ATÉ AGORA</span>
              <div>
                <span>{ingredients[selection.bread].name}</span>
                {selection.proteinCount > 0 && (
                  <span>
                    {selection.proteinCount}× {ingredients[selection.protein].name}
                  </span>
                )}
                {extraOrder
                  .filter((id) => selection.extras[id] > 0)
                  .map((id) => (
                    <span key={id}>
                      {selection.extras[id]}× {ingredients[id].name}
                    </span>
                  ))}
                {selection.sauce !== 'none' ? (
                  <span>{ingredients[selection.sauce].name}</span>
                ) : null}
              </div>
            </div>
          </div>
          <div className={styles.panel}>
            <div className={styles.mobilePreview} aria-hidden="true">
              <div className={styles.mobilePreviewImage}>
                <BurgerPreview selection={selection} exploded={exploded} compact />
              </div>
              <div className={styles.mobilePreviewInfo}>
                <span>Sua combinação</span>
                <strong>{money(price)}</strong>
                <small>
                  <Icon name="layers" size={13} />
                  {builderSteps[step]} · etapa {step + 1} de 4
                </small>
              </div>
            </div>
            <div className={styles.panelHeading}>
              <span>Seu burger, suas escolhas</span>
              <span>
                Etapa {step + 1} de {builderSteps.length}
              </span>
            </div>
            <div
              ref={tabList}
              className={styles.tabs}
              role="tablist"
              aria-label="Etapas do montador"
            >
              {builderSteps.map((name, i) => (
                <button
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  key={name}
                  id={`builder-tab-${i}`}
                  role="tab"
                  aria-selected={step === i}
                  aria-controls="builder-panel"
                  tabIndex={step === i ? 0 : -1}
                  onClick={() => setStep(i)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      navigate(i + 1);
                    }
                    if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      navigate(i - 1);
                    }
                    if (e.key === 'Home') {
                      e.preventDefault();
                      navigate(0);
                    }
                    if (e.key === 'End') {
                      e.preventDefault();
                      navigate(3);
                    }
                  }}
                >
                  <span>{(i + 1).toString().padStart(2, '0')}</span>
                  {name}
                </button>
              ))}
            </div>
            <div
              id="builder-panel"
              role="tabpanel"
              aria-labelledby={`builder-tab-${step}`}
              className={styles.picker}
            >
              <IngredientPicker model={model} />
            </div>
            <div className={styles.panelBottom}>
              <DrinkPicker drinks={drinks} value={drinkId} onChange={setDrinkId} />
              {step < 3 ? (
                <button className={styles.next} onClick={() => navigate(step + 1)}>
                  Próximo: {builderSteps[step + 1]} <Icon name="arrow-right" size={17} />
                </button>
              ) : (
                <p className={styles.done}>
                  <Icon name="check" size={17} />
                  {selection.proteinCount > 0
                    ? 'Sua combinação está pronta.'
                    : 'Falta escolher a proteína.'}
                </p>
              )}
              {selection.proteinCount === 0 && (
                <p id="builder-protein-hint" className={styles.emptyHint}>
                  Só o pão por enquanto. Escolha a proteína para adicionar à sacola.
                </p>
              )}
              <div className={styles.total}>
                <div>
                  <span>{drink ? 'Burger + bebida' : 'Seu burger'}</span>
                  <strong aria-live="polite" aria-atomic="true">
                    {money(price)}
                  </strong>
                  <small>Base com pão: {money(BASE_PRICE)} + ingredientes</small>
                </div>
                <button
                  disabled={selection.proteinCount === 0}
                  aria-describedby={
                    selection.proteinCount === 0 ? 'builder-protein-hint' : undefined
                  }
                  className={`button ${styles.add}`}
                  onClick={() => {
                    if (selection.proteinCount === 0) return;
                    addCustom(selection);
                    if (drink) addProduct(drink.id);
                  }}
                  aria-label={`Adicionar ${drink ? 'burger e bebida' : 'seu burger'} de ${money(price)} à sacola`}
                >
                  <Icon name="shopping-bag" size={19} />
                  <span>Adicionar à sacola</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
