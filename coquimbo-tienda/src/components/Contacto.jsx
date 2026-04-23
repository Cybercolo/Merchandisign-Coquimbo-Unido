import { useReveal } from '../hooks/useReveal';
import WhatsAppButton from './WhatsAppButton';
import styles from './Contacto.module.css';

export default function Contacto() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="contacto"
      className={styles.section}
      aria-labelledby="contacto-title"
    >
      <div className={styles.inner}>
        <div
          ref={ref}
          className={`${styles.box} ${visible ? styles.revealed : ''}`}
        >
          <h2 id="contacto-title" className={styles.title}>
            Contacto
          </h2>
          <p className={styles.text}>
            Contáctanos y compra directamente por WhatsApp. Respondemos rápido, sin vueltas.
          </p>
          <WhatsAppButton
            className={styles.bigBtn}
            label="Escribir por WhatsApp"
          />
        </div>
      </div>
    </section>
  );
}
