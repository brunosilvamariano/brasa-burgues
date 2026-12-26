'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { BurgerPreview } from '@/features/burger-builder/components/BurgerPreview';
import { useCart } from './CartProvider';
import { CheckoutPanel } from './CheckoutPanel';
import { emptyCheckout } from '@/lib/checkout';
import { money } from '@/lib/pricing';
import { QuantityControl } from '@/components/ui/QuantityControl';
import { Icon } from '@/components/ui/Icon';
import styles from './CartDrawer.module.css';
export function CartDrawer() {
  const { open, setOpen, items, total, count, remove, changeQuantity } = useCart();
  const ref = useRef<HTMLDialogElement>(null);
  const [review, setReview] = useState(false);
  const [checkoutDetails, setCheckoutDetails] = useState({ ...emptyCheckout });
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    else if (!open && dialog?.open) dialog.close();
    if (!open) {
      setReview(false);
      setCheckoutDetails({ ...emptyCheckout });
    }
  }, [open]);
  return (
    <dialog
      className={styles.dialog}
      ref={ref}
      aria-labelledby="cart-title"
      onCancel={() => setOpen(false)}
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className={styles.content}>
        <div className={styles.header}>
          <div>
            <p>SUAS ESCOLHAS, JUNTINHAS.</p>
            <h2 id="cart-title">
              {review ? 'Seu pedido.' : 'Sua sacola.'}
              <span>{count.toString().padStart(2, '0')}</span>
            </h2>
          </div>
          <button
            className={styles.close}
            onClick={() => setOpen(false)}
            aria-label="Fechar sacola"
          >
            <Icon name="close" />
          </button>
        </div>
        {items.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyArt} aria-hidden="true">
              <span className={styles.emptyOrbit} />
              <div className={styles.emptyBag}>
                <span className={styles.emptyHandle} />
                <Image src="/brand/symbol-dark.svg" width={42} height={42} alt="" />
                <span>BRASA 47</span>
              </div>
              <span className={styles.emptySeal}>
                <Icon name="flame" size={20} />
              </span>
            </div>
            <span className={styles.emptyKicker}>Ainda sem escolhas</span>
            <h3>
              Falta a primeira <span>mordida.</span>
            </h3>
            <p className={styles.emptyDescription}>
              Escolha um clássico da casa ou monte um burger com seus ingredientes favoritos.
            </p>
            <div className={styles.emptyActions}>
              <a
                href="#cardapio"
                className={`button ${styles.emptyCta}`}
                onClick={() => setOpen(false)}
              >
                Explorar o cardápio <Icon name="arrow-right" size={18} />
              </a>
              <a href="#montador" className={styles.emptyBuild} onClick={() => setOpen(false)}>
                <Icon name="sliders" size={15} /> Montar do meu jeito
              </a>
            </div>
          </div>
        ) : review ? (
          <CheckoutPanel
            items={items}
            details={checkoutDetails}
            setDetails={setCheckoutDetails}
            onBack={() => setReview(false)}
          />
        ) : (
          <>
            <div className={styles.list}>
              {items.map((item) => (
                <article className={styles.item} key={item.key}>
                  <div
                    className={`${styles.itemImage} ${item.image.startsWith('/images/drinks/') ? styles.drinkImage : ''}`}
                  >
                    {item.selection ? (
                      <BurgerPreview selection={item.selection} exploded={false} compact />
                    ) : (
                      <Image src={item.image} alt="" fill sizes="84px" />
                    )}
                  </div>
                  <div className={styles.itemBody}>
                    <div className={styles.itemTitle}>
                      <h3>{item.name}</h3>
                      {!review ? (
                        <button
                          onClick={() => remove(item.key)}
                          aria-label={`Remover ${item.name}`}
                        >
                          <Icon name="trash" size={17} />
                        </button>
                      ) : null}
                    </div>
                    <p>{item.description}</p>
                    <div className={styles.itemBottom}>
                      {review ? (
                        <span>
                          {item.quantity} {item.quantity === 1 ? 'unidade' : 'unidades'}
                        </span>
                      ) : (
                        <QuantityControl
                          label={item.name}
                          value={item.quantity}
                          min={1}
                          max={20}
                          onChange={(v) => changeQuantity(item.key, v - item.quantity)}
                        />
                      )}
                      <strong>{money(item.price * item.quantity)}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className={styles.footer}>
              <div className={styles.subtotal}>
                <span>Subtotal dos itens</span>
                <strong>{money(total)}</strong>
              </div>
              <p className={styles.fine}>
                Na próxima etapa: seus dados, retirada ou motoboy e pagamento.
              </p>
              <button
                type="button"
                className={`button ${styles.checkout}`}
                onClick={() => setReview(true)}
              >
                Revisar minha combinação <Icon name="arrow-right" size={19} />
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
