'use client';
import Image from 'next/image';
import type { Product } from '@/types/catalog';
import { money } from '@/lib/pricing';
import { useCart } from '@/features/cart/CartProvider';
import { Icon } from '@/components/ui/Icon';
import styles from './ProductCard.module.css';
export function ProductCard({ product }: { product: Product }) {
  const { addProduct } = useCart();
  return (
    <article className={styles.card}>
      <div className={`${styles.image} ${product.category === 'drinks' ? styles.drinkImage : ''}`}>
        {product.badge ? <span className={styles.badge}>{product.badge}</span> : null}
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width:600px) 90vw, (max-width:900px) 45vw, 30vw"
        />
      </div>
      <div className={styles.body}>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className={styles.bottom}>
          <span className={styles.price}>{money(product.price)}</span>
          <button
            className={styles.add}
            aria-label={`Adicionar ${product.name} à sacola`}
            onClick={() => addProduct(product.id)}
          >
            <Icon name="plus" size={22} />
          </button>
        </div>
      </div>
    </article>
  );
}
