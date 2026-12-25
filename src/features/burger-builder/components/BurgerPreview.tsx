import { useId } from 'react';
import { extraOrder, ingredients } from '@/data/ingredients';
import type { BurgerSelection } from '@/types/catalog';
import styles from '../styles/BurgerPreview.module.css';
export function BurgerPreview({
  selection,
  exploded,
  compact = false,
}: {
  selection: BurgerSelection;
  exploded: boolean;
  compact?: boolean;
}) {
  const titleId = useId();
  const layerIds = [
    'brioche-bottom',
    ...Array.from({ length: selection.proteinCount }, () => selection.protein),
    ...extraOrder.flatMap((id) => Array.from({ length: selection.extras[id] }, () => id)),
    ...(selection.sauce === 'none' ? [] : [selection.sauce]),
    selection.bread,
  ];
  let position = 0;
  const layers = layerIds.map((id, i) => {
    if (i) position -= ingredients[id].offset + (exploded ? 32 : 0);
    return { id, position, key: `${id}-${layerIds.slice(0, i).filter((x) => x === id).length}` };
  });
  const highest = position - 90,
    lowest = 80,
    midpoint = (highest + lowest) / 2,
    scale = Math.min(1, 510 / (lowest - highest));
  return (
    <div className={`${styles.preview} ${compact ? styles.compact : ''}`}>
      <div className={styles.orbit} aria-hidden="true" />
      <span className={styles.corner}>SUA COMBINAÇÃO</span>
      <svg viewBox="0 0 800 700" role="img" aria-labelledby={titleId} className={styles.svg}>
        <title id={titleId}>
          {`Montagem ilustrada do seu hambúrguer com ${layerIds.length} camadas`}
        </title>
        <ellipse cx="400" cy="604" rx="230" ry="17" fill="#000" opacity=".2" />
        <g
          className="burger-assembly"
          transform={`translate(400 352) scale(${scale}) translate(-400 ${-midpoint})`}
        >
          {layers.map((l) => (
            <g key={l.key} className="burger-layer">
              <image
                className="burger-layer-image"
                href={ingredients[l.id].image}
                x="0"
                y="0"
                width="800"
                height="240"
                style={{ transform: `translateY(${l.position - 120}px)` }}
              />
            </g>
          ))}
        </g>
      </svg>
      <div className={styles.caption}>
        <span className={styles.smallDot} />
        <span>Sua combinação, camada por camada.</span>
      </div>
    </div>
  );
}
