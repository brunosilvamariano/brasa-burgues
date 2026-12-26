import { HeroBurger } from './HeroBurger';
import { Icon } from '@/components/ui/Icon';
import styles from './Hero.module.css';
export function Hero() {
  return (
    <section className={styles.hero} id="inicio" aria-labelledby="hero-title">
      <div className={`container ${styles.content}`}>
        <div className={`hero-enter ${styles.text}`}>
          <p className={`eyebrow ${styles.label}`}>Smash do seu jeito</p>
          <h1 id="hero-title">
            Seu burger.
            <br />
            Suas <span>regras.</span>
          </h1>
          <p className={styles.description}>
            Pão macio, borda crocante e a sua combinação favorita. Aqui, a próxima mordida começa
            com você.
          </p>
          <div className={styles.buttons}>
            <a className="button" href="#montador">
              <Icon name="sliders" size={21} /> Monte o seu burger
            </a>
            <a className={styles.menuLink} href="#cardapio">
              <Icon name="menu-book" size={21} /> Explorar cardápio
            </a>
          </div>
          <div className={styles.note}>
            <span className={styles.dot} />
            <span>Feito de escolhas. Montado por você.</span>
          </div>
        </div>
        <HeroBurger />
        <div className={styles.sticker}>
          <svg viewBox="0 0 160 160" role="img" aria-label="Sem receita para ser igual. Brasa 47.">
            <defs>
              <path id="brasa-seal-top" d="M29 75a51 51 0 0 1 102 0" />
              <path id="brasa-seal-bottom" d="M25 96Q80 151 135 96" />
            </defs>
            <circle className={styles.sealSurface} cx="80" cy="80" r="75" />
            <circle className={styles.sealInner} cx="80" cy="80" r="65" />
            <g transform="translate(0 10)">
              <text className={styles.sealTop}>
                <textPath href="#brasa-seal-top" startOffset="50%" textAnchor="middle">
                  SEM RECEITA
                </textPath>
              </text>
              <text className={styles.sealBottom}>
                <textPath href="#brasa-seal-bottom" startOffset="50%" textAnchor="middle">
                  PARA SER IGUAL.
                </textPath>
              </text>
              <g className={styles.sealFlame} transform="translate(62 46) scale(1.5)">
                <path d="M12 3c1 4 3 5.2 5 7.5 1.6 1.8 2 3.1 2 4.5a7 7 0 0 1-14 0c0-1.3.4-2.5 1.2-3.7.2 2.3 1.5 3.8 3.2 3.8 1.6 0 2.3-1.3 2.3-2.8 0-2-1.4-3.4-1.4-5.2 0-1.5.6-2.9 1.7-4.1Z" />
                <path
                  className={styles.sealEmber}
                  d="M12 14c.2 2 2 2.5 2 4a2 2 0 0 1-4 0c0-1.5 1.5-2 2-4Z"
                />
              </g>
              <text className={styles.sealNumber} x="80" y="109" textAnchor="middle">
                47
              </text>
            </g>
            <circle className={styles.sealDot} cx="25" cy="83" r="1.6" />
            <circle className={styles.sealDot} cx="135" cy="83" r="1.6" />
          </svg>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <span>
            <Icon name="burger" size={18} /> Bons ingredientes
          </span>
          <span>
            <Icon name="plus" size={15} /> Sua combinação
          </span>
          <span>
            <Icon name="flame" size={18} /> Muito mais personalidade
          </span>
          <span className={styles.demo}>Monte seu burger · Peça pelo WhatsApp</span>
        </div>
      </div>
    </section>
  );
}
