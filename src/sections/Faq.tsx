import styles from './Faq.module.css';
const items = [
  {
    q: 'Como funciona o montador?',
    a: 'Escolha pão, proteína, extras e molho. A ilustração e o preço mudam conforme sua seleção. Você pode separar as camadas para ver os ingredientes e adicionar sua combinação à sacola.',
  },
  {
    q: 'Posso fazer um pedido de verdade?',
    a: 'Não. A Brasa 47 é uma marca fictícia criada para o portfólio da Clarideias Digitais. O carrinho e o resumo demonstram a experiência, sem enviar pedidos ou realizar cobranças.',
  },
  {
    q: 'Minha sacola fica salva?',
    a: 'Sim, quando o armazenamento local do navegador está disponível. A sacola é salva neste navegador. Você pode alterar quantidades ou remover os itens a qualquer momento.',
  },
  {
    q: 'O burger de grão-de-bico é vegano?',
    a: 'O Verde da Casa usa um disco de grão-de-bico, mas este cardápio é conceitual. Não há validação de ingredientes, alergênicos ou preparo para fazer uma alegação de produto vegano.',
  },
];
export function Faq() {
  return (
    <section className={styles.section} aria-labelledby="faq-title">
      <div className={`container ${styles.grid}`}>
        <div>
          <p className="eyebrow">Antes da primeira mordida</p>
          <h2 id="faq-title">Tudo às claras.</h2>
          <p className={styles.note}>Uma boa experiência também responde às suas dúvidas.</p>
        </div>
        <div className={styles.items}>
          {items.map(({ q, a }) => (
            <details key={q}>
              <summary>
                {q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
