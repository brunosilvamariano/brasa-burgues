'use client';
import { useCart } from './CartProvider';
import { money } from '@/lib/pricing';
import { Icon } from '@/components/ui/Icon';
import styles from './CartFeedback.module.css';
export function CartFeedback() {
  const { notice, count, total, setOpen, open } = useCart();
  return (
    <>
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {notice}
      </div>
      <div className={styles.live}>
        {notice ? (
          <div className={styles.toast}>
            <Icon name="check" size={18} />
            {notice}
            <button onClick={() => setOpen(true)}>Ver sacola</button>
          </div>
        ) : null}
      </div>
      {count > 0 && !open ? (
        <div className={styles.mobileBar}>
          <button onClick={() => setOpen(true)}>
            <span>
              <Icon name="shopping-bag" size={19} />
              Ver sacola <b>{count}</b>
            </span>
            <strong>
              {money(total)} <Icon name="arrow-right" size={18} />
            </strong>
          </button>
        </div>
      ) : null}
    </>
  );
}
