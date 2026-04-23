import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Productos from './components/Productos';
import SobreNosotros from './components/SobreNosotros';
import Contacto from './components/Contacto';
import WhatsAppButton from './components/WhatsAppButton';
import './App.css';

function App() {
  return (
    <div className="page-shell">
      <Navbar />
      <main>
        <Hero />
        <Productos />
        <SobreNosotros />
        <Contacto />
      </main>
      <footer className="site-footer">
        <p>
          Tienda no oficial de ejemplo — merchandising con identidad pirata.
          Coquimbo Unido en el corazón.
        </p>
      </footer>
      <WhatsAppButton floating />
    </div>
  );
}

export default App;
