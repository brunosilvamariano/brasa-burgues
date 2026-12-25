import Image from 'next/image';
import { Reveal } from '@/animations/Reveal';
import { Icon } from '@/components/ui/Icon';
import styles from './About.module.css';
export function About() {
  return (
    <section className={styles.section} id="a-brasa" aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.visual}>
          <Image
            src="/images/combos/combo-47.webp"
            alt="Uma combinação de hambúrguer clássico, batatas fritas e refrigerante."
            width={1200}
            height={1200}
            sizes="(max-width:800px) 90vw, 45vw"
          />
          <span className={styles.stamp}>
            BOM DE VER.
            <br />
            MELHOR DE
            <br />
            IMAGINAR.
          </span>
        </Reveal>
        <Reveal>
          <p className={`eyebrow ${styles.label}`}>A Brasa</p>
          <h2 id="about-title" className="section-title">
            Uma boa ideia.
            <br />
            Muitas <span>camadas.</span>
          </h2>
          <p className={styles.description}>
            A Brasa 47 nasceu de uma vontade simples: transformar a escolha de um burger em parte da
            experiência.
          </p>
          <p className={styles.secondary}>
            Clássicos com personalidade e espaço para inventar. Do pão ao último molho, cada camada
            tem o seu lugar. E você escolhe quais entram.
          </p>
          <div className={styles.features}>
            <span>
              <Icon name="burger" size={20} /> Ingredientes à sua escolha
            </span>
            <span>
              <Icon name="plus" size={20} /> Uma combinação que é sua
            </span>
          </div>
          <div className={styles.portfolio}>
            <span>UM PROJETO DA CLARIDEIAS DIGITAIS</span>
            <p>
              Hamburgueria fictícia, experiência de verdade. Este site é um estudo de design e
              desenvolvimento para portfólio, com fotos conceituais e pedidos simulados.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
