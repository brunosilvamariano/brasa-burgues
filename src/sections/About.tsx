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
            alt="Uma combinação de hambúrguer clássico, batatas fritas e refrigerante em lata."
            width={1200}
            height={1200}
            sizes="(max-width:460px) calc(100vw - 40px), (max-width:800px) 420px, 520px"
          />
          <span className={styles.stamp}>
            BOM DE VER.
            <br />
            MELHOR DE
            <br />
            SABOREAR.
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
            <span>DO SEU JEITO, ATÉ O ÚLTIMO MOLHO</span>
            <p>
              Escolha seus ingredientes, revise sua sacola e continue pelo WhatsApp para combinar os
              detalhes do pedido.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
