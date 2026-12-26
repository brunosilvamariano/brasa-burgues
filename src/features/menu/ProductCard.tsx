'use client';
import Image from 'next/image';
import type { Product } from '@/types/catalog';
import { money } from '@/lib/pricing';
import { useCart } from '@/features/cart/CartProvider';
import { Icon } from '@/components/ui/Icon';
import { QuantityControl } from '@/components/ui/QuantityControl';
import styles from './ProductCard.module.css';
export function ProductCard({ product }: { product: Product }) {
  const { items, addProduct, changeQuantity, remove } = useCart();
  const cartItem = items.find((item) => item.productId === product.id);
  return (
    <article className={styles.card}>
      <div className={`${styles.image} ${product.category === 'drinks' ? styles.drinkImage : ''}`}>
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width:360px) 104px, (max-width:600px) 120px, (min-width:821px) and (max-width:1100px) 140px, 184px"
        />
      </div>
      <div className={styles.body}>
        {product.badge ? <span className={styles.badge}>{product.badge}</span> : null}
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className={styles.bottom}>
          <span className={styles.price}>{money(product.price)}</span>
          {cartItem ? (
            <div className={styles.quantity}>
              <QuantityControl
                label={product.name}
                value={cartItem.quantity}
                min={0}
                max={20}
                onChange={(quantity) => {
                  if (quantity === 0) remove(cartItem.key);
                  else changeQuantity(cartItem.key, quantity - cartItem.quantity);
                }}
              />
            </div>
          ) : (
            <button
              type="button"
              className={styles.add}
              aria-label={`Adicionar ${product.name} à sacola`}
              onClick={() => addProduct(product.id)}
            >
              <Icon name="shopping-bag" size={17} />
              Adicionar
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
