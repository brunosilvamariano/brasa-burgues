import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import styles from './Footer.module.css';
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <a href="#inicio" aria-label="Voltar ao início da Brasa 47">
            <Image
              src="/brand/logo-light.svg"
              width={240}
              height={60}
              alt="Brasa 47 — Smash do seu jeito"
            />
          </a>
          <nav className={styles.links} aria-label="Explore a Brasa">
            <a href="#cardapio">
              <Icon name="menu-book" size={17} />
              Cardápio
            </a>
            <a href="#montador">
              <Icon name="sliders" size={17} />
              Monte o seu
            </a>
            <a href="#a-brasa">
              <Icon name="flame" size={17} />A Brasa
            </a>
          </nav>
          <a
            className={styles.credit}
            href="https://www.clarideias.com.br/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Uma ideia da</span>
            <Image
              src="/brand/clarideias-digitais-white.png"
              width={512}
              height={118}
              sizes="140px"
              alt="Clarideias Digitais"
              className={styles.creditLogo}
            />
          </a>
        </div>
        <div className={styles.word} aria-hidden="true">
          SMASH DO
          <br />
          <span>SEU JEITO.</span>
        </div>
        <div className={styles.bottom}>
          <span className={styles.signature}>
            Brasa 47 <span>Smash do seu jeito.</span>
          </span>
          <span className={styles.orderNote}>Pedidos pelo WhatsApp.</span>
          <a className={styles.backTop} href="#inicio">
            Voltar ao topo{' '}
            <span>
              <Icon name="arrow-right" size={16} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
