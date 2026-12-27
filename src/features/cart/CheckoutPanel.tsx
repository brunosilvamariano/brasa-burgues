'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import QRCode from 'qrcode';
import type { Dispatch, SetStateAction } from 'react';
import type { CartItem } from '@/types/catalog';
import {
  checkoutTotals,
  DELIVERY_FEE_CENTS,
  formatCep,
  formatPhone,
  itemDetails,
  validateCheckout,
  type CheckoutDetails,
} from '@/lib/checkout';
import { money } from '@/lib/pricing';
import { pixPayload } from '@/lib/pix';
import { orderMessage, whatsappOrderUrl } from '@/lib/whatsapp';
import { Icon } from '@/components/ui/Icon';
import styles from './CheckoutPanel.module.css';

function PixCode({ payload, message }: { payload: string; message: string }) {
  const [image, setImage] = useState('');
  const [status, setStatus] = useState('');
  const codeRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    let active = true;
    QRCode.toDataURL(payload, { width: 600, margin: 4, errorCorrectionLevel: 'M' })
      .then((url) => {
        if (active) setImage(url);
      })
      .catch(() => {
        if (active) setStatus('Não foi possível gerar a imagem. Use o código Copia e Cola abaixo.');
      });
    return () => {
      active = false;
    };
  }, [payload]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(payload);
      setStatus('Código Pix copiado.');
    } catch {
      codeRef.current?.focus();
      codeRef.current?.select();
      setStatus('Selecione e copie o código abaixo.');
    }
  }
  async function share() {
    if (!image) return;
    const blob = await (await fetch(image)).blob();
    const file = new File([blob], 'brasa47-pix.png', { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: 'Pedido Brasa 47 e Pix', text: message });
      } catch (error) {
        if (!(error instanceof Error && error.name === 'AbortError'))
          setStatus('Use Baixar QR Code e anexe a imagem na conversa do WhatsApp.');
      }
    } else setStatus('Use Baixar QR Code e anexe a imagem na conversa do WhatsApp.');
  }
  return (
    <section className={styles.pix} aria-labelledby="pix-title">
      <div>
        <span className={styles.eyebrow}>Pagamento por Pix</span>
        <h3 id="pix-title">Tudo pronto para copiar.</h3>
        <p>
          Recebedor: Bruno Mariano Silva
          <br />
          Chave: (47) 99159-7258
        </p>
      </div>
      {image ? (
        <img src={image} width={220} height={220} alt="QR Code Pix do valor total deste pedido" />
      ) : (
        <p role="status">Gerando QR Code…</p>
      )}
      <p className={styles.notice}>
        Confirme a disponibilidade e o prazo com a loja antes de pagar. Confira o recebedor no seu
        banco. O pagamento será conferido pela loja.
      </p>
      <label htmlFor="pix-payload">Pix Copia e Cola</label>
      <textarea id="pix-payload" ref={codeRef} value={payload} readOnly rows={3} />
      <div className={styles.pixActions}>
        <button type="button" onClick={copy}>
          Copiar código Pix
        </button>
        {image && (
          <a href={image} download="brasa47-pix.png">
            Baixar QR Code
          </a>
        )}
        {image && (
          <button type="button" onClick={share}>
            Compartilhar QR Code
          </button>
        )}
      </div>
      <p role="status" className={styles.feedback}>
        {status}
      </p>
      <p className={styles.helper}>
        O botão de WhatsApp envia os dados do pedido e o Pix Copia e Cola. Para enviar a imagem,
        compartilhe o QR Code ou baixe e anexe na conversa.
      </p>
    </section>
  );
}

export function CheckoutPanel({
  items,
  details,
  setDetails,
  onBack,
}: {
  items: CartItem[];
  details: CheckoutDetails;
  setDetails: Dispatch<SetStateAction<CheckoutDetails>>;
  onBack: () => void;
}) {
  const [stage, setStage] = useState<'details' | 'delivery' | 'payment' | 'summary'>('details');
  const stages = ['details', 'delivery', 'payment', 'summary'] as const;
  const stageIndex = stages.indexOf(stage);
  const stageLabels = ['Seus dados', 'Entrega', 'Pagamento', 'Conferência'];
  const stageTitles = [
    'Como podemos te chamar?',
    'Como você vai receber?',
    'Como prefere pagar?',
    'Confira cada detalhe.',
  ];
  const stageDescriptions = [
    'Informe seu nome e contato para a loja identificar o pedido.',
    'Escolha retirada ou motoboy. A taxa aparece no total antes de continuar.',
    'Escolha a forma de pagamento. Você ainda vai conferir tudo antes de enviar.',
    'Confira os blocos abaixo. A mensagem será aberta no WhatsApp para você enviar à loja.',
  ];
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const totals = checkoutTotals(items, details);
  const delivery = details.fulfillment === 'delivery';
  const payload =
    stage === 'summary' && details.payment === 'pix' ? pixPayload(totals.total, reference) : '';
  const set = (key: keyof CheckoutDetails, value: string) =>
    setDetails((current) => ({ ...current, [key]: value }));
  useEffect(() => {
    const title = heading.current;
    title?.closest('dialog')?.scrollTo({ top: 0, behavior: 'instant' });
    title?.focus({ preventScroll: true });
  }, [stage]);
  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const invalid = validateCheckout(details, totals.total, stage === 'summary' ? 'all' : stage);
    if (invalid) {
      setError(invalid);
      return;
    }
    setError('');
    if (stage === 'details') {
      setStage('delivery');
      return;
    }
    if (stage === 'delivery') {
      setStage('payment');
      return;
    }
    const finalError = validateCheckout(details, totals.total);
    if (finalError) {
      setError(finalError);
      return;
    }
    setReference(
      (current) =>
        current ||
        `BRASA${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    );
    setStage('summary');
  }
  const totalsView = (
    <dl className={styles.totals}>
      <div>
        <dt>Itens</dt>
        <dd>{money(totals.subtotal)}</dd>
      </div>
      <div>
        <dt>{delivery ? 'Entrega por motoboy' : 'Retirada no local'}</dt>
        <dd>{delivery ? money(totals.delivery) : 'Sem taxa'}</dd>
      </div>
      <div className={styles.grandTotal}>
        <dt>Total do pedido</dt>
        <dd>{money(totals.total)}</dd>
      </div>
    </dl>
  );
  return (
    <div className={styles.checkout}>
      <ol className={styles.steps} aria-label="Etapas do pedido">
        {stages.map((step, index) => (
          <li
            key={step}
            aria-current={stage === step ? 'step' : undefined}
            data-complete={index < stageIndex}
          >
            <button
              type="button"
              disabled={index >= stageIndex}
              onClick={() => {
                setError('');
                setStage(step);
              }}
              aria-label={
                index < stageIndex ? `Voltar para ${stageLabels[index]}` : stageLabels[index]
              }
            >
              <span>
                {index < stageIndex ? (
                  <Icon name="check" size={12} />
                ) : (
                  String(index + 1).padStart(2, '0')
                )}
              </span>
              {stageLabels[index]}
            </button>
          </li>
        ))}
      </ol>
      <div className={styles.overview} aria-label="Resumo dos valores">
        <div>
          <strong>
            {items.reduce((sum, item) => sum + item.quantity, 0)}{' '}
            {items.reduce((sum, item) => sum + item.quantity, 0) === 1
              ? 'item na sacola'
              : 'itens na sacola'}
          </strong>
          <small>{delivery ? `Motoboy: + ${money(totals.delivery)}` : 'Retirada sem taxa'}</small>
        </div>
        <div>
          <small>Total</small>
          <strong>{money(totals.total)}</strong>
        </div>
      </div>
      <p className={styles.stepHint}>Etapa {stageIndex + 1} de 4</p>
      <h3 ref={heading} tabIndex={-1} className={styles.title}>
        {stageTitles[stageIndex]}
      </h3>
      <p className={styles.intro}>{stageDescriptions[stageIndex]}</p>
      {stage !== 'summary' ? (
        <form onSubmit={review}>
          {stage === 'details' && (
            <fieldset className={styles.section}>
              <legend>
                <span>01</span> Quem está pedindo
              </legend>
              <label htmlFor="checkout-name">Seu nome</label>
              <input
                id="checkout-name"
                autoComplete="name"
                value={details.name}
                maxLength={80}
                minLength={2}
                required
                onChange={(e) => set('name', e.target.value)}
              />
              <label htmlFor="checkout-phone">Telefone / WhatsApp</label>
              <input
                id="checkout-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="(47) 99999-9999"
                value={details.phone}
                required
                onChange={(e) => set('phone', formatPhone(e.target.value))}
              />
            </fieldset>
          )}
          {stage === 'delivery' && (
            <fieldset className={styles.section}>
              <legend>
                <span>02</span> Como você vai receber
              </legend>
              <div className={styles.choices}>
                <label className={details.fulfillment === 'pickup' ? styles.selected : ''}>
                  <input
                    type="radio"
                    name="fulfillment"
                    value="pickup"
                    checked={!delivery}
                    onChange={() => set('fulfillment', 'pickup')}
                  />
                  <span>
                    <strong>Retirar no local</strong>
                    <small>Sem taxa de entrega</small>
                  </span>
                </label>
                <label className={delivery ? styles.selected : ''}>
                  <input
                    type="radio"
                    name="fulfillment"
                    value="delivery"
                    checked={delivery}
                    onChange={() => set('fulfillment', 'delivery')}
                  />
                  <span>
                    <strong>Receber por motoboy</strong>
                    <small>Taxa fixa de {money(DELIVERY_FEE_CENTS)}</small>
                  </span>
                </label>
              </div>
              {delivery ? (
                <div className={styles.address}>
                  <p className={styles.helper}>
                    A loja confirma a cobertura e o prazo pelo WhatsApp.
                  </p>
                  <div className={styles.columns}>
                    <div>
                      <label htmlFor="checkout-cep">CEP</label>
                      <input
                        id="checkout-cep"
                        inputMode="numeric"
                        autoComplete="postal-code"
                        value={details.cep}
                        placeholder="00000-000"
                        required
                        onChange={(e) => set('cep', formatCep(e.target.value))}
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-state">Estado (UF)</label>
                      <input
                        id="checkout-state"
                        autoComplete="address-level1"
                        value={details.state}
                        placeholder="SC"
                        maxLength={2}
                        required
                        pattern="[A-Z]{2}"
                        onChange={(e) =>
                          set('state', e.target.value.replace(/[^a-z]/gi, '').toUpperCase())
                        }
                      />
                    </div>
                  </div>
                  <label htmlFor="checkout-city">Cidade</label>
                  <input
                    id="checkout-city"
                    autoComplete="address-level2"
                    value={details.city}
                    required
                    maxLength={80}
                    onChange={(e) => set('city', e.target.value)}
                  />
                  <label htmlFor="checkout-neighborhood">Bairro</label>
                  <input
                    id="checkout-neighborhood"
                    autoComplete="address-level3"
                    value={details.neighborhood}
                    required
                    maxLength={80}
                    onChange={(e) => set('neighborhood', e.target.value)}
                  />
                  <label htmlFor="checkout-street">Rua / avenida</label>
                  <input
                    id="checkout-street"
                    autoComplete="address-line1"
                    value={details.street}
                    required
                    maxLength={120}
                    onChange={(e) => set('street', e.target.value)}
                  />
                  <div className={styles.columns}>
                    <div>
                      <label htmlFor="checkout-number">Número</label>
                      <input
                        id="checkout-number"
                        value={details.number}
                        placeholder="Ex.: 120 ou s/n"
                        required
                        maxLength={15}
                        onChange={(e) => set('number', e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-complement">
                        Complemento <small>(opcional)</small>
                      </label>
                      <input
                        id="checkout-complement"
                        autoComplete="address-line2"
                        value={details.complement}
                        maxLength={100}
                        placeholder="Apto., bloco, casa"
                        onChange={(e) => set('complement', e.target.value)}
                      />
                    </div>
                  </div>
                  <label htmlFor="checkout-reference">
                    Ponto de referência <small>(opcional)</small>
                  </label>
                  <input
                    id="checkout-reference"
                    value={details.reference}
                    maxLength={160}
                    onChange={(e) => set('reference', e.target.value)}
                  />
                  <label htmlFor="checkout-recipient">
                    Quem recebe <small>(se for outra pessoa)</small>
                  </label>
                  <input
                    id="checkout-recipient"
                    value={details.recipient}
                    maxLength={80}
                    placeholder="Em branco: seu nome"
                    onChange={(e) => set('recipient', e.target.value)}
                  />
                </div>
              ) : (
                <p className={styles.helper}>
                  Combine com a loja o endereço e o horário de retirada antes de sair.
                </p>
              )}
            </fieldset>
          )}
          {stage === 'payment' && (
            <>
              {' '}
              <fieldset className={styles.section}>
                <legend>
                  <span>03</span> Pagamento
                </legend>
                <div className={styles.payments}>
                  {(
                    [
                      ['pix', 'Pix'],
                      ['card', 'Cartão'],
                      ['cash', 'Dinheiro'],
                    ] as const
                  ).map(([value, label]) => (
                    <label className={details.payment === value ? styles.selected : ''} key={value}>
                      <input
                        type="radio"
                        name="payment"
                        value={value}
                        checked={details.payment === value}
                        onChange={() => set('payment', value)}
                      />
                      {label}
                    </label>
                  ))}
                </div>
                <p className={styles.helper}>
                  {details.payment === 'pix'
                    ? 'O QR Code e o Pix Copia e Cola aparecem na conferência do pedido.'
                    : details.payment === 'card'
                      ? 'Pagamento na retirada ou entrega. Confirme a disponibilidade da maquininha com a loja.'
                      : 'Se precisar de troco, informe abaixo o valor da nota.'}
                </p>
                {details.payment === 'cash' && (
                  <>
                    <label htmlFor="checkout-change">
                      Troco para (R$) <small>(opcional)</small>
                    </label>
                    <input
                      id="checkout-change"
                      inputMode="decimal"
                      value={details.changeFor}
                      placeholder="Ex.: 100,00"
                      maxLength={12}
                      onChange={(e) =>
                        set(
                          'changeFor',
                          e.target.value.replace(/[^\d,]/g, '').replace(/(,.*),/g, '$1'),
                        )
                      }
                    />
                    <p className={styles.helper}>Em branco: não preciso de troco.</p>
                  </>
                )}
              </fieldset>
              <section className={styles.section}>
                <h4>Algum detalhe importante?</h4>
                <label htmlFor="checkout-notes">
                  Observações <small>(opcional)</small>
                </label>
                <textarea
                  id="checkout-notes"
                  rows={3}
                  value={details.notes}
                  maxLength={600}
                  placeholder="Instruções para a entrega ou observações sobre o pedido."
                  onChange={(e) => set('notes', e.target.value)}
                />
              </section>
            </>
          )}
          {stage === 'payment' && totalsView}
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
          <button type="submit" className={`button ${styles.primary}`}>
            {stage === 'details'
              ? 'Continuar para entrega'
              : stage === 'delivery'
                ? 'Escolher pagamento'
                : 'Conferir meu pedido'}{' '}
            <Icon name="arrow-right" size={18} />
          </button>
          <button
            type="button"
            className={styles.back}
            onClick={() => {
              setError('');
              if (stageIndex === 0) onBack();
              else setStage(stages[stageIndex - 1]);
            }}
          >
            {stageIndex === 0 ? 'Voltar à sacola' : 'Voltar à etapa anterior'}
          </button>
        </form>
      ) : (
        <>
          <section className={styles.section}>
            <h4>
              Seu pedido <small>{reference}</small>
            </h4>
            <div className={styles.items}>
              {items.map((item, index) => (
                <article key={item.key}>
                  <h5>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {item.quantity} × {item.name}
                  </h5>
                  <ul>
                    {itemDetails(item).map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                  <div className={styles.itemPrices}>
                    <span>{money(item.price)} / un.</span>
                    <strong>{money(item.price * item.quantity)}</strong>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className={styles.section}>
            <h4>Quem pediu</h4>
            <p className={styles.customer}>
              <strong>{details.name}</strong>
              <br />
              {details.phone}
            </p>
          </section>
          <section className={styles.section}>
            <h4>{delivery ? 'Entrega por motoboy' : 'Retirada no local'}</h4>
            {delivery ? (
              <dl className={styles.detailRows}>
                <div>
                  <dt>Recebedor</dt>
                  <dd>{details.recipient || details.name}</dd>
                </div>
                <div>
                  <dt>Rua / avenida</dt>
                  <dd>{details.street}</dd>
                </div>
                <div>
                  <dt>Número</dt>
                  <dd>{details.number}</dd>
                </div>
                {details.complement && (
                  <div>
                    <dt>Complemento</dt>
                    <dd>{details.complement}</dd>
                  </div>
                )}
                <div>
                  <dt>Bairro</dt>
                  <dd>{details.neighborhood}</dd>
                </div>
                <div>
                  <dt>Cidade / UF</dt>
                  <dd>
                    {details.city} / {details.state}
                  </dd>
                </div>
                <div>
                  <dt>CEP</dt>
                  <dd>{details.cep}</dd>
                </div>
                {details.reference && (
                  <div>
                    <dt>Referência</dt>
                    <dd>{details.reference}</dd>
                  </div>
                )}
              </dl>
            ) : (
              <p className={styles.customer}>Sem taxa. Combine o local e o horário com a loja.</p>
            )}
          </section>
          <section className={styles.section}>
            <h4>Pagamento</h4>
            <p className={styles.customer}>
              {details.payment === 'pix'
                ? 'Pix · aguardando pagamento e conferência'
                : details.payment === 'card'
                  ? 'Cartão na retirada / entrega'
                  : `Dinheiro · ${details.changeFor ? 'troco para ' + money(Math.round(Number(details.changeFor.replace(',', '.')) * 100)) : 'sem troco'}`}
            </p>
          </section>
          {details.notes.trim() && (
            <section className={styles.section}>
              <h4>Observações</h4>
              <p className={styles.customer}>{details.notes}</p>
            </section>
          )}
          {totalsView}
          {payload && (
            <PixCode
              key={payload}
              payload={payload}
              message={orderMessage(items, details, reference, payload)}
            />
          )}
          <p className={styles.notice}>
            Ao continuar, os dados acima serão incluídos na mensagem para a loja. O pedido só será
            confirmado após o atendimento pelo WhatsApp.
          </p>
          <a
            className={`button ${styles.primary}`}
            href={whatsappOrderUrl(items, details, reference, payload || undefined)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enviar pedido no WhatsApp <Icon name="arrow-right" size={18} />
          </a>
          <button type="button" className={styles.back} onClick={() => setStage('details')}>
            Editar dados do pedido
          </button>
        </>
      )}
    </div>
  );
}
