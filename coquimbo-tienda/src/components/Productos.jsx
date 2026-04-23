import { useMemo, useState } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { useReveal } from '../hooks/useReveal';
import ProductoCard from './ProductoCard';
import styles from './Productos.module.css';

export default function Productos() {
  const [category, setCategory] = useState('Todos');
  const [headerRef, headerVisible] = useReveal();

  const filtered = useMemo(() => {
    if (category === 'Todos') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === category);
  }, [category]);

  return (
    <section
      id="productos"
      className={styles.section}
      aria-labelledby="productos-title"
    >
      <div className={styles.inner}>
        <header
          ref={headerRef}
          className={`${styles.header} ${headerVisible ? styles.revealed : ''}`}
        >
          <h2 id="productos-title" className={styles.title}>
            Productos
          </h2>
          <p className={styles.lead}>
            Compra al tiro por WhatsApp. Stock y envíos a todo Chile — escríbenos
            y te cotizamos el despacho.
          </p>
        </header>

        <div
          className={styles.filters}
          role="group"
          aria-label="Filtrar por categoría"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`${styles.filter} ${category === cat ? styles.filterActive : ''}`}
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        <ul className={styles.grid}>
          {filtered.map((product) => (
            <li key={product.id} className={styles.item}>
              <ProductoCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
