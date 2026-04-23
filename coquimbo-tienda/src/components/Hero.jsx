import { useReveal } from '../hooks/useReveal';
import styles from './Hero.module.css';

export default function Hero() {
  const [ref, visible] = useReveal();

  const scrollToProducts = () => {
    document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div
        ref={ref}
        className={`${styles.content} ${visible ? styles.revealed : ''}`}
      >
        <div className={styles.grid}>
          <div className={styles.copy}>
            <p className={styles.tag}>Puro aguante pirata · Puerto y cancha</p>

            <h1 id="hero-title" className={styles.title}>
              Pasión Pirata <span aria-hidden="true">🏴‍☠️</span>
            </h1>
            <p className={styles.subtitle}>
              Merchandising de Coquimbo Unido, !Fuerza y Coraje!
            </p>
            <div className={styles.buttonContainer}>
              <button type="button" className={styles.cta} onClick={scrollToProducts}>
                Ver productos
              </button>
            </div>
          </div>

          <div className={styles.logoCol}>
            <img
              src="/logo.png"
              alt="Escudo Coquimbo Unido"
              className={styles.heroLogo}
              width={480}
              height={480}
              onError={(e) => {
                e.currentTarget.src =
                  'https://placehold.co/480x480/000000/FFD700?text=CU';
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
