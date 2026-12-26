import { extraOrder } from '@/data/ingredients';
import { ingredientPhotos } from '@/data/ingredientPhotos';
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
  const layerIds = [
    'brioche-bottom',
    ...Array.from({ length: selection.proteinCount }, () => selection.protein),
    ...extraOrder.flatMap((id) => Array.from({ length: selection.extras[id] }, () => id)),
    ...(selection.sauce === 'none' ? [] : [selection.sauce]),
    selection.bread,
  ];
  let previousTop = 0;
  let previousHeight = 0;
  let previousVisible = 0;
  const layers = layerIds.map((id, index) => {
    const photo = ingredientPhotos[id];
    const height = (photo.height * 800) / 1024;
    const top =
      index === 0
        ? -height
        : exploded
          ? previousTop - 24 - height
          : previousTop + previousHeight - previousVisible - height;
    previousTop = top;
    previousHeight = height;
    previousVisible = photo.visible;
    return {
      id,
      photo,
      top,
      height,
      key: id + '-' + layerIds.slice(0, index).filter((value) => value === id).length,
    };
  });
  const highest = Math.min(...layers.map((layer) => layer.top));
  const midpoint = highest / 2;
  const scale = Math.min(1, 500 / -highest);
  return (
    <div className={`${styles.preview} ${compact ? styles.compact : ''}`}>
      <span className={styles.corner}>SUA COMBINAÇÃO</span>
      <svg
        viewBox="0 0 800 700"
        role="img"
        aria-label={`Seu hambúrguer montado com ${layerIds.length} camadas`}
        className={styles.svg}
      >
        <ellipse cx="400" cy="610" rx="230" ry="17" fill="#000" opacity=".2" />
        <g
          className="burger-assembly"
          transform={`translate(400 340) scale(${scale}) translate(-400 ${-midpoint})`}
        >
          {layers.map((layer) => (
            <g key={layer.key} className="burger-layer">
              <g className="burger-layer-image" style={{ transform: `translateY(${layer.top}px)` }}>
                <svg
                  x="0"
                  y="0"
                  width="800"
                  height={layer.height}
                  viewBox={`0 ${layer.photo.y} 1024 ${layer.photo.height}`}
                  overflow="hidden"
                  aria-hidden="true"
                >
                  <image href={layer.photo.src} width="1024" height="1536" />
                </svg>
              </g>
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
