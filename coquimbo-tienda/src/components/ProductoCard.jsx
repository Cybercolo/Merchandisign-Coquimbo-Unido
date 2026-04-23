import { useReveal } from '../hooks/useReveal';
import WhatsAppButton from './WhatsAppButton';
import styles from './ProductoCard.module.css';

/**
 * Card de producto con imagen placeholder sustituible vía prop `product.image`.
 */
export default function ProductoCard({ product }) {
  const [ref, visible] = useReveal({ threshold: 0.08 });

  return (
    <article
      ref={ref}
      className={`${styles.card} ${visible ? styles.revealed : ''}`}
    >
      <div className={styles.imageWrap}>
        <img
          src={product.image}
          alt={product.name}
          className={styles.image}
          loading="lazy"
          width={400}
          height={400}
        />
      </div>
      <div className={styles.body}>
        <p className={styles.category}>{product.category}</p>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.price}>{product.price}</p>
        <WhatsAppButton
          productName={product.name}
          className={styles.waBtn}
          label="Comprar por WhatsApp"
        />
      </div>
    </article>
  );
}
