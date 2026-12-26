import { IngredientPhoto } from './IngredientPhoto';
import type { Bread, Protein, Sauce } from '@/types/catalog';
import { extraOrder, ingredients } from '@/data/ingredients';
import { money } from '@/lib/pricing';
import { QuantityControl } from '@/components/ui/QuantityControl';
import { Icon } from '@/components/ui/Icon';
import type { BuilderModel } from '../hooks/useBurgerBuilder';
import styles from '../styles/IngredientPicker.module.css';
export function IngredientPicker({ model }: { model: BuilderModel }) {
  const { selection, step, setBread, setProtein, setProteinCount, setExtra, setSauce } = model;
  if (step === 0)
    return (
      <fieldset className={styles.field}>
        <legend>Primeiro, um bom começo.</legend>
        <p className={styles.hint}>O brioche já faz parte do seu burger.</p>
        <div className={styles.choices}>
          {(['sesame-top', 'brioche-top'] as Bread[]).map((id) => (
            <label
              key={id}
              className={`${styles.choice} ${selection.bread === id ? styles.selected : ''}`}
            >
              <input
                type="radio"
                name="bread"
                value={id}
                checked={selection.bread === id}
                onChange={() => setBread(id)}
              />
              <IngredientPhoto id={id} className={styles.photo} />
              <span>
                <strong>{ingredients[id].name}</strong>
                <small>Incluso na base</small>
              </span>
              <span className={styles.radioMark}>
                <Icon name="check" size={13} />
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  if (step === 1)
    return (
      <fieldset className={styles.field}>
        <legend>A estrela da sua combinação.</legend>
        <p className={styles.hint}>Escolha a proteína e quantas camadas vão no seu burger.</p>
        <div className={styles.choices}>
          {(['smash-beef', 'chickpea-patty'] as Protein[]).map((id) => (
            <label
              key={id}
              className={`${styles.choice} ${selection.protein === id && selection.proteinCount > 0 ? styles.selected : ''}`}
            >
              <input
                type="radio"
                name="protein"
                checked={selection.protein === id && selection.proteinCount > 0}
                onChange={() => setProtein(id)}
              />
              <IngredientPhoto id={id} className={styles.photo} />
              <span>
                <strong>{ingredients[id].name}</strong>
                <small>{money(ingredients[id].price)} por camada</small>
              </span>
              <span className={styles.radioMark}>
                <Icon name="check" size={13} />
              </span>
            </label>
          ))}
        </div>
        <div className={styles.quantityRow}>
          <span>Camadas de proteína</span>
          <QuantityControl
            label="proteína"
            value={selection.proteinCount}
            min={0}
            max={2}
            onChange={setProteinCount}
          />
        </div>
      </fieldset>
    );
  if (step === 2)
    return (
      <fieldset className={styles.field}>
        <legend>O detalhe muda tudo.</legend>
        <p className={styles.hint}>Adicione os seus favoritos à combinação.</p>
        <div className={styles.extras}>
          {extraOrder.map((id) => (
            <div key={id} className={styles.extra}>
              <IngredientPhoto id={id} className={styles.photo} />
              <span>
                <strong>{ingredients[id].name}</strong>
                <small>+ {money(ingredients[id].price)}</small>
              </span>
              <QuantityControl
                label={ingredients[id].name}
                value={selection.extras[id]}
                max={ingredients[id].max}
                onChange={(n) => setExtra(id, n)}
              />
            </div>
          ))}
        </div>
      </fieldset>
    );
  return (
    <fieldset className={styles.field}>
      <legend>Seu toque final.</legend>
      <p className={styles.hint}>Escolha o molho ou deixe sem.</p>
      <div className={styles.choices}>
        {(['house-sauce', 'herb-sauce', 'none'] as Sauce[]).map((id) => (
          <label
            key={id}
            className={`${styles.choice} ${selection.sauce === id ? styles.selected : ''}`}
          >
            <input
              type="radio"
              name="sauce"
              checked={selection.sauce === id}
              onChange={() => setSauce(id)}
            />
            {id === 'none' ? (
              <span className={styles.noSauce}>
                <Icon name="minus" size={28} />
              </span>
            ) : (
              <IngredientPhoto id={id} className={styles.photo} />
            )}
            <span>
              <strong>{id === 'none' ? 'Sem molho' : ingredients[id].name}</strong>
              <small>{id === 'none' ? 'Sem adicional' : `+ ${money(ingredients[id].price)}`}</small>
            </span>
            <span className={styles.radioMark}>
              <Icon name="check" size={13} />
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
