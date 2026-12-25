import { Icon } from '@/components/ui/Icon';
import styles from './Hero.module.css';
export function Hero() {
  return (
    <section className={styles.hero} id="inicio" aria-labelledby="hero-title">
      <div className={styles.visual}>
        <picture>
          <source media="(max-width:600px)" srcSet="/images/hero/hero-mobile.webp" />
          <img
            src="/images/hero/hero-desktop.webp"
            alt="Hambúrguer duplo com cheddar derretido e picles, em pão brioche com gergelim."
            width={1536}
            height={1024}
            fetchPriority="high"
          />
        </picture>
      </div>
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
              Monte o seu burger <Icon name="arrow-right" />
            </a>
            <a className={styles.menuLink} href="#cardapio">
              Explorar cardápio <Icon name="chevron-right" size={18} />
            </a>
          </div>
          <div className={styles.note}>
            <span className={styles.dot} />
            <span>Feito de escolhas. Montado por você.</span>
          </div>
        </div>
        <div className={styles.sticker}>
          <Icon name="flame" size={28} />
          <span>
            SEM RECEITA
            <br />
            PARA SER IGUAL.
          </span>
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
          <span className={styles.demo}>Marca fictícia · Experimente a demonstração</span>
        </div>
      </div>
    </section>
  );
}
