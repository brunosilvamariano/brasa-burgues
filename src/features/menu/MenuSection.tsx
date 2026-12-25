'use client';
import { useState } from 'react';
import { categories, products } from '@/data/catalog';
import type { Category } from '@/types/catalog';
import { ProductCard } from './ProductCard';
import { Reveal } from '@/animations/Reveal';
import styles from './MenuSection.module.css';
export function MenuSection() {
  const [category, setCategory] = useState<Category>('burgers');
  const shown = products.filter((p) => p.category === category);
  return (
    <section className={styles.section} id="cardapio" aria-labelledby="menu-title">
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
        <div className={styles.filters} role="group" aria-label="Categorias do cardápio">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              aria-pressed={category === c.id}
              className={category === c.id ? styles.active : ''}
            >
              {c.label}
              <span>
                {products
                  .filter((p) => p.category === c.id)
                  .length.toString()
                  .padStart(2, '0')}
              </span>
            </button>
          ))}
        </div>
        <div className={styles.grid} aria-live="polite" aria-atomic="false">
          {shown.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <p className={styles.disclaimer}>
          Cardápio e valores ilustrativos. Este é um projeto de portfólio.
        </p>
      </div>
    </section>
  );
}
