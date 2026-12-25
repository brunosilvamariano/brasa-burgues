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
          <div className={styles.links}>
            <a href="#cardapio">Cardápio</a>
            <a href="#montador">Monte o seu</a>
            <a href="#a-brasa">A Brasa</a>
          </div>
          <a
            className={styles.credit}
            href="https://www.clarideias.com.br/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Uma ideia da Clarideias <Icon name="arrow-right" size={16} />
          </a>
        </div>
        <div className={styles.word} aria-hidden="true">
          SMASH DO
          <br />
          <span>SEU JEITO.</span>
        </div>
        <div className={styles.bottom}>
          <span>Brasa 47 · Marca fictícia para portfólio.</span>
          <span>Fotos conceituais. Pedidos e valores demonstrativos.</span>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </div>
    </footer>
  );
}
