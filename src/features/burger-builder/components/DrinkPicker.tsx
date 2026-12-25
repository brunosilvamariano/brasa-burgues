'use client';
import { useId } from 'react';
import Image from 'next/image';
import type { Product } from '@/types/catalog';
import { money } from '@/lib/pricing';
import { Icon } from '@/components/ui/Icon';
import { useDrinkSelect } from '../hooks/useDrinkSelect';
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
  const id = useId();
  const options = [{ id: '', name: 'Sem bebida', price: 0, image: '' }, ...drinks];
  const selected = options.find((option) => option.id === value) ?? options[0];
  const model = useDrinkSelect(
    options.map((option) => option.id),
    value,
    onChange,
  );
  function content(option: (typeof options)[number]) {
    return (
      <>
        {option.image ? (
          <Image src={option.image} alt="" width={34} height={40} />
        ) : (
          <span className={styles.none} aria-hidden="true">
            <Icon name="burger" size={22} />
          </span>
        )}
        <span className={styles.text}>
          <strong>{option.name}</strong>
          <small>{option.id ? '+' + money(option.price) : 'Só o burger, do seu jeito'}</small>
        </span>
      </>
    );
  }
  return (
    <div className={styles.picker} ref={model.root}>
      <span id={id + '-label'} className={styles.label}>
        Vai querer uma bebida?
      </span>
      <div className={styles.control}>
        <button
          ref={model.trigger}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={model.open}
          aria-controls={model.open ? id + '-list' : undefined}
          aria-labelledby={id + '-label ' + id + '-value'}
          aria-activedescendant={model.open ? id + '-option-' + model.active : undefined}
          className={styles.trigger}
          onClick={() => (model.open ? model.setOpen(false) : model.show())}
          onKeyDown={model.onKeyDown}
        >
          <span className={styles.selected} id={id + '-value'}>
            {content(selected)}
          </span>
          <span className={styles.chevron} data-open={model.open}>
            <Icon name="chevron-right" size={18} />
          </span>
        </button>
        {model.open && (
          <div
            className={styles.list}
            data-side={model.placement.side}
            style={{ maxHeight: model.placement.height }}
            role="listbox"
            id={id + '-list'}
            aria-labelledby={id + '-label'}
            ref={model.list}
          >
            {options.map((option, index) => (
              <div
                key={option.id}
                id={id + '-option-' + index}
                role="option"
                aria-selected={option.id === value}
                data-active={model.active === index}
                className={styles.option}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => model.choose(index)}
              >
                {content(option)}
                <span className={styles.check} aria-hidden="true">
                  {option.id === value && <Icon name="check" size={18} />}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
      <p className={styles.hint}>A bebida entra como um item separado na sacola.</p>
    </div>
  );
}
