import Image from 'next/image';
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
        <a className={styles.sticker} href="#cardapio" aria-label="Veja os burgers do cardápio">
          <span className={styles.detailFrame}>
            <Image src="/images/products/duplo-bacon.webp" alt="" fill sizes="240px" />
            <span className={styles.detailArrow}>
              <Icon name="arrow-right" size={17} />
            </span>
          </span>
          <span className={styles.detailCaption}>O sabor está nos detalhes.</span>
        </a>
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
