import { Icon } from './Icon';
import styles from './QuantityControl.module.css';
export function QuantityControl({
  label,
  value,
  min = 0,
  max = 2,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className={styles.control} role="group" aria-label={`Quantidade de ${label}`}>
      <button
        type="button"
        aria-label={`Diminuir ${label}`}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        <Icon name="minus" size={15} />
      </button>
      <output aria-label={`Quantidade de ${label}`} aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        aria-label={`Aumentar ${label}`}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        <Icon name="plus" size={15} />
      </button>
    </div>
  );
}
