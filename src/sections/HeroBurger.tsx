'use client';
import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import styles from './HeroBurger.module.css';

// Whole, isolated ingredients from a transparent photographic sprite sheet.
const layers = [
  { crop: 10, height: 347, closed: 174, open: 0 },
  { crop: 376, height: 160, closed: 390, open: 345 },
  { crop: 555, height: 190, closed: 385, open: 505 },
  { crop: 741, height: 161, closed: 470, open: 690 },
  { crop: 913, height: 195, closed: 470, open: 855 },
  { crop: 1105, height: 163, closed: 560, open: 1045 },
  { crop: 1289, height: 239, closed: 610, open: 1205 },
];
export function HeroBurger() {
  const root = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);
  const progress = useRef(0);
  useEffect(() => {
    const node = root.current;
    const hero = node?.closest('section');
    if (!node || !hero) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let frame = 0;
    let target = 0;
    let previousTime = 0;
    function animate(time: number) {
      frame = 0;
      const elapsed = previousTime ? Math.min(48, time - previousTime) : 16;
      previousTime = time;
      const amount = reduced.matches ? 1 : 1 - Math.exp(-elapsed / 145);
      progress.current += (target - progress.current) * amount;
      if (Math.abs(target - progress.current) < 0.001) progress.current = target;
      node!.style.setProperty('--spread', progress.current.toFixed(4));
      if (progress.current !== target) frame = requestAnimationFrame(animate);
      else previousTime = 0;
    }
    function update() {
      const rect = hero!.getBoundingClientRect();
      const scroll = Math.max(0, Math.min(1, -rect.top / (rect.height * 0.6)));
      target = finePointer.matches && hovering.current ? 1 : reduced.matches ? 0 : scroll;
      if (!frame) frame = requestAnimationFrame(animate);
    }
    const enter = () => {
      hovering.current = true;
      update();
    };
    const leave = () => {
      hovering.current = false;
      update();
    };
    node.addEventListener('pointerenter', enter);
    node.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    reduced.addEventListener('change', update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener('pointerenter', enter);
      node.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      reduced.removeEventListener('change', update);
    };
  }, []);
  return (
    <div ref={root} className={styles.art} style={{ '--spread': 0 } as CSSProperties}>
      <svg
        className={styles.burger}
        viewBox="0 0 1024 1024"
        role="img"
        aria-label="Hambúrguer duplo fotográfico com pão de gergelim, picles, cheddar e smash bovino, em camadas interativas"
      >
        <ellipse className={styles.shadow} cx="512" cy="925" rx="330" ry="30" />
        <g className={styles.assembly}>
          {[...layers].reverse().map((layer, index) => (
            <g
              key={index}
              className={styles.layer}
              style={{ '--offset': layer.open - layer.closed } as CSSProperties}
            >
              <svg
                x="0"
                y={layer.closed}
                width="1024"
                height={layer.height}
                viewBox={`0 ${layer.crop} 1024 ${layer.height}`}
                overflow="hidden"
                aria-hidden="true"
              >
                <image href="/images/hero/burger-layers.webp" width="1024" height="1536" />
              </svg>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
