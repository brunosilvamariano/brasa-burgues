'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { categories, products } from '@/data/catalog';
import type { Category } from '@/types/catalog';
import { ProductCard } from './ProductCard';
import { Reveal } from '@/animations/Reveal';
import styles from './MenuSection.module.css';
export function MenuSection() {
  const [category, setCategory] = useState<Category>('burgers');
  const [pinned, setPinned] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const categorySurface = useRef<HTMLDivElement>(null);
  const productGrid = useRef<HTMLDivElement>(null);
  const scrollToProducts = useRef(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    let observer: IntersectionObserver | undefined;
    function observe() {
      observer?.disconnect();
      if (!sentinel.current) return;
      const headerHeight =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header')) || 0;
      observer = new IntersectionObserver(
        ([entry]) => {
          setPinned(!entry.isIntersecting && entry.boundingClientRect.top < headerHeight);
        },
        { rootMargin: `-${headerHeight}px 0px 0px 0px`, threshold: 0 },
      );
      observer.observe(sentinel.current);
    }
    observe();
    window.addEventListener('resize', observe);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', observe);
    };
  }, []);
  useEffect(() => {
    if (!scrollToProducts.current) return;
    scrollToProducts.current = false;
    const frame = requestAnimationFrame(() => {
      if (!productGrid.current || !categorySurface.current) return;
      const headerHeight =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header')) || 0;
      const top =
        window.scrollY +
        productGrid.current.getBoundingClientRect().top -
        headerHeight -
        (parseFloat(
          getComputedStyle(categorySurface.current).getPropertyValue('--pinned-bar-height'),
        ) || categorySurface.current.getBoundingClientRect().height) -
        16;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [category]);
  function selectCategory(next: Category) {
    if (next === category) return;
    scrollToProducts.current =
      pinned ||
      Boolean(
        productGrid.current &&
        categorySurface.current &&
        productGrid.current.getBoundingClientRect().top <
          categorySurface.current.getBoundingClientRect().bottom + 24,
      );
    setCategory(next);
  }
  const shown = products.filter((p) => p.category === category);
  return (
    <section className={styles.section} id="cardapio" aria-labelledby="menu-title">
      <div ref={sentinel} className={styles.categorySentinel} aria-hidden="true" />
      <div className={`${styles.categoryBar} ${pinned ? styles.pinned : ''}`}>
        <div ref={categorySurface} className={styles.categorySurface}>
          <div className="container">
            <div className={styles.filters} role="group" aria-label="Categorias do cardápio">
              {categories.map((c) => {
                const categoryProducts = products.filter((product) => product.category === c.id);
                const representative = categoryProducts[0];
                return (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => selectCategory(c.id)}
                    aria-label={`${c.label}, ${categoryProducts.length} ${categoryProducts.length === 1 ? 'produto' : 'produtos'}`}
                    aria-pressed={category === c.id}
                    className={category === c.id ? styles.active : ''}
                  >
                    <span
                      className={`${styles.categoryImage} ${c.id === 'drinks' ? styles.categoryDrink : ''}`}
                      aria-hidden="true"
                    >
                      {representative ? (
                        <Image
                          src={representative.image}
                          alt=""
                          fill
                          sizes="(max-width:600px) 72px, 88px"
                        />
                      ) : null}
                    </span>
                    <span className={styles.categoryLabel} aria-hidden="true">
                      {c.id === 'sides' ? (
                        <>
                          <span className={styles.categoryFullName}>{c.label}</span>
                          <span className={styles.categoryShortName}>Acomp.</span>
                        </>
                      ) : (
                        c.label
                      )}
                      <span className={styles.categoryCount}>
                        {categoryProducts.length.toString().padStart(2, '0')}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <Reveal>
          <div className={styles.heading}>
            <div>
              <p className="eyebrow">O cardápio</p>
              <h2 className="section-title" id="menu-title">
                Difícil é escolher.
                <br />
                Bom é experimentar.
              </h2>
            </div>
            <p>
              Dos clássicos às combinações que saem do óbvio. Encontre o seu favorito — ou invente
              um no montador.
            </p>
          </div>
        </Reveal>
        <div ref={productGrid} className={styles.grid} aria-live="polite" aria-atomic="false">
          {shown.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <p className={styles.disclaimer}>Escolha seu favorito e confira o pedido na sacola.</p>
      </div>
    </section>
  );
}
