import type { CSSProperties } from 'react';
import styles from './Icon.module.css';
export type IconName =
  | 'arrow-right'
  | 'chevron-right'
  | 'shopping-bag'
  | 'plus'
  | 'minus'
  | 'close'
  | 'check'
  | 'menu'
  | 'trash'
  | 'flame'
  | 'burger'
  | 'info'
  | 'clock'
  | 'circle-check'
  | 'sliders'
  | 'menu-book'
  | 'layers'
  | 'rotate-ccw'
  | 'cup';
export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const style = {
    '--icon-url': `url(/icons/interface/${name}.svg)`,
    '--icon-size': `${size}px`,
  } as CSSProperties;
  return <span className={styles.icon} style={style} aria-hidden="true" />;
}
