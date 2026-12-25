import Image from 'next/image';
import type { Product } from '@/types/catalog';
import { money } from '@/lib/pricing';
import styles from '../styles/DrinkPicker.module.css';
export function DrinkPicker({
  drinks,
  value,
  onChange,
}: {
  drinks: Product[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <fieldset className={styles.fieldset}>
      <legend>Vai querer uma bebida?</legend>
      <div className={styles.options}>
        <label className={styles.option}>
          <input
            type="radio"
            name="builder-drink"
            checked={value === ''}
            onChange={() => onChange('')}
          />
          <span className={styles.none} aria-hidden="true">
            —
          </span>
          <span>
            <strong>Sem bebida</strong>
            <small>Só o burger, do seu jeito</small>
          </span>
        </label>
        {drinks.map((drink) => (
          <label className={styles.option} key={drink.id}>
            <input
              type="radio"
              name="builder-drink"
              checked={value === drink.id}
              onChange={() => onChange(drink.id)}
            />
            <Image src={drink.image} alt="" width={48} height={64} />
            <span>
              <strong>{drink.name}</strong>
              <small>+{money(drink.price)}</small>
            </span>
          </label>
        ))}
      </div>
      <p>A bebida entra como um item separado na sacola.</p>
    </fieldset>
  );
}
