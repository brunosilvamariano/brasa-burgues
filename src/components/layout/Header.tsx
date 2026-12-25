'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useCart } from '@/features/cart/CartProvider';
import { Icon } from '@/components/ui/Icon';
import styles from './Header.module.css';
export function Header() {
  const [menu, setMenu] = useState(false);
  const { count, setOpen } = useCart();
  useEffect(() => {
    if (!menu) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [menu]);
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#inicio" aria-label="Brasa 47, início" onClick={() => setMenu(false)}>
          <Image
            src="/brand/logo-light.svg"
            width={210}
            height={53}
            alt="Brasa 47 — Smash do seu jeito"
            priority
          />
        </a>
        <nav
          id="main-nav"
          aria-label="Navegação principal"
          className={`${styles.nav} ${menu ? styles.expanded : ''}`}
        >
          <a href="#cardapio" onClick={() => setMenu(false)}>
            Cardápio
          </a>
          <a href="#montador" onClick={() => setMenu(false)}>
            Monte o seu <span>↗</span>
          </a>
          <a href="#a-brasa" onClick={() => setMenu(false)}>
            A Brasa
          </a>
        </nav>
        <div className={styles.actions}>
          <button
            className={styles.bag}
            onClick={() => {
              setOpen(true);
              setMenu(false);
            }}
            aria-label={`Abrir sacola, ${count} ${count === 1 ? 'item' : 'itens'}`}
          >
            <Icon name="shopping-bag" />
            <span className={styles.bagLabel}>Sua sacola</span>
            <span className={styles.count}>{count}</span>
          </button>
          <button
            className={styles.toggle}
            aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menu}
            aria-controls="main-nav"
            onClick={() => setMenu(!menu)}
          >
            <Icon name={menu ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
