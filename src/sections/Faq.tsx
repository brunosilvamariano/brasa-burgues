import { Icon } from '@/components/ui/Icon';
import styles from './Faq.module.css';
const items = [
  {
    q: 'Como funciona o montador?',
    a: 'Escolha pão, proteína, extras e molho. A ilustração e o preço mudam conforme sua seleção. Você pode separar as camadas para ver os ingredientes e adicionar sua combinação à sacola.',
  },
  {
    q: 'Como finalizo meu pedido?',
    a: 'Revise os itens na sacola e toque em Continuar no WhatsApp. Envie a mensagem para confirmar disponibilidade, entrega e pagamento.',
  },
  {
    q: 'Minha sacola fica salva?',
    a: 'Sim, quando o armazenamento local do navegador está disponível. A sacola é salva neste navegador. Você pode alterar quantidades ou remover os itens a qualquer momento.',
  },
  {
    q: 'O burger de grão-de-bico é vegano?',
    a: 'O Verde da Casa usa um disco de grão-de-bico. Consulte o atendimento sobre os demais ingredientes, alergênicos e condições de preparo antes de pedir.',
  },
];
export function Faq() {
  return (
    <section className={styles.section} aria-labelledby="faq-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <p className="eyebrow">Antes da primeira mordida</p>
          <h2 id="faq-title">
            Tudo às <span>claras.</span>
          </h2>
          <p className={styles.note}>Uma boa experiência também responde às suas dúvidas.</p>
        </div>
        <div className={styles.items}>
          {items.map(({ q, a }, index) => (
            <details key={q} name="brasa-faq">
              <summary>
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={styles.question}>{q}</span>
                <span className={styles.toggle} aria-hidden="true">
                  <Icon name="plus" size={18} />
                </span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
