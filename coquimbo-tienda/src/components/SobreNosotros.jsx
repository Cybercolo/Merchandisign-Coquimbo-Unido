import { useReveal } from '../hooks/useReveal';
import styles from './SobreNosotros.module.css';

export default function SobreNosotros() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="nosotros"
      className={styles.section}
      aria-labelledby="nosotros-title"
    >
      <div className={styles.inner}>
        <div
          ref={ref}
          className={`${styles.panel} ${visible ? styles.revealed : ''}`}
        >
          <h2 id="nosotros-title" className={styles.title}>
            Sobre nosotros
          </h2>
          <p className={styles.text}>
            Somos hinchas de corazón de Coquimbo Unido llevando el aguante pirata
            a todo Chile. Vendemos productos con identidad, pasión y estilo — caleta
            fiel al puerto y a la camiseta.
          </p>
          <p className={styles.text}>
            Si buscas algo que no está en la web, igual conversamos: mandamos fotos
           de lo que quieres y haremos lo posible por crearlo para ti.
          </p>
        </div>
      </div>
    </section>
  );
}
