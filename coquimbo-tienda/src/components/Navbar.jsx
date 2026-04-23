import { useState } from 'react';
import styles from './Navbar.module.css';

const LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#productos', label: 'Productos' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Principal">
        <a href="#inicio" className={styles.brand} onClick={closeMenu}>
          <img
            src="/logo.png"
            alt="Coquimbo Unido"
            className={styles.logo}
            width={48}
            height={48}
            onError={(e) => {
              e.currentTarget.src =
                'https://placehold.co/96x96/000000/FFD700?text=CU';
            }}
          />
          <span className={styles.brandText}>Tienda de Coquimbo Unido</span>
        </a>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={open ? `${styles.bar} ${styles.barOpen1}` : styles.bar} />
          <span className={open ? `${styles.bar} ${styles.barOpen2}` : styles.bar} />
          <span className={open ? `${styles.bar} ${styles.barOpen3}` : styles.bar} />
        </button>

        <ul
          id="menu-principal"
          className={`${styles.links} ${open ? styles.linksOpen : ''}`}
        >
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className={styles.link} onClick={closeMenu}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
