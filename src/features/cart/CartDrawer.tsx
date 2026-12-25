'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useCart } from './CartProvider';
import { money } from '@/lib/pricing';
import { QuantityControl } from '@/components/ui/QuantityControl';
import { Icon } from '@/components/ui/Icon';
import styles from './CartDrawer.module.css';
export function CartDrawer() {
  const { open, setOpen, items, total, count, remove, changeQuantity, clear } = useCart();
  const ref = useRef<HTMLDialogElement>(null);
  const [review, setReview] = useState(false),
    [simulated, setSimulated] = useState(false);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    else if (!open && dialog?.open) dialog.close();
    if (!open) {
      setReview(false);
      setSimulated(false);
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
              {simulated ? 'Tudo combinado.' : review ? 'Seu resumo.' : 'Sua sacola.'}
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
        {simulated ? (
          <div className={styles.success}>
            <span>
              <Icon name="circle-check" size={52} />
            </span>
            <h3>Deu até fome.</h3>
            <p>
              Você concluiu a simulação da Brasa 47. Nenhum pedido foi enviado e nenhum pagamento
              foi realizado.
            </p>
            <button
              className="button"
              onClick={() => {
                clear();
                setOpen(false);
              }}
            >
              Voltar para a Brasa <Icon name="arrow-right" size={18} />
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className={styles.empty}>
            <Icon name="shopping-bag" size={52} />
            <h3>Falta a primeira mordida.</h3>
            <p>Escolha um clássico ou dê personalidade ao seu burger no montador.</p>
            <button className="button" onClick={() => setOpen(false)}>
              Explorar o cardápio <Icon name="arrow-right" size={18} />
            </button>
          </div>
        ) : (
          <>
            <div className={styles.list}>
              {items.map((item) => (
                <article className={styles.item} key={item.key}>
                  <div className={styles.itemImage}>
                    <Image src={item.image} alt="" fill sizes="84px" />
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
              {review ? (
                <div className={styles.demo}>
                  <Icon name="info" size={19} />
                  <p>
                    <strong>Uma experiência de portfólio.</strong> Esta hamburgueria é fictícia. A
                    conclusão apenas demonstra o fluxo, sem cobrança ou envio.
                  </p>
                </div>
              ) : null}
              <div className={styles.subtotal}>
                <span>Subtotal</span>
                <strong>{money(total)}</strong>
              </div>
              <p className={styles.fine}>
                Valores ilustrativos. Sem entrega ou pagamento nesta demonstração.
              </p>
              {review ? (
                <>
                  <button
                    className={`button ${styles.checkout}`}
                    onClick={() => setSimulated(true)}
                  >
                    Concluir simulação <Icon name="check" size={19} />
                  </button>
                  <button className={styles.back} onClick={() => setReview(false)}>
                    Voltar à sacola
                  </button>
                </>
              ) : (
                <button className={`button ${styles.checkout}`} onClick={() => setReview(true)}>
                  Revisar minha combinação <Icon name="arrow-right" size={19} />
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
