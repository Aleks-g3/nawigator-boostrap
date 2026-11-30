import './App.css';
import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Attractions } from './components/Attractions';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="App">
      <a className="visually-hidden-focusable" href="#main">
        Przejdź do treści
      </a>
      <h1 className="visually-hidden">
        D.W. Nawigator — dom wczasowy w Ostrowie
      </h1>
      <Navbar />
      <main id="main">
        <section id="home" aria-labelledby="home-title">
          <h2 id="home-title" className="visually-hidden">
            Nasza oferta
          </h2>
          <Home />
        </section>
        <section id="o-nas" aria-labelledby="about-title">
          <h2 id="about-title" className="visually-hidden">
            O naszym domu
          </h2>
          <About />
        </section>
        <section id="galeria" aria-labelledby="gallery-title">
          <h2 id="gallery-title" className="visually-hidden">
            Galeria zdjęć
          </h2>
          <Gallery />
        </section>
        <section id="kontakt" aria-labelledby="contact-title">
          <h2 id="contact-title" className="visually-hidden">
            Kontakt i lokalizacja
          </h2>
          <Contact />
        </section>
        <section id="attractions" aria-labelledby="attractions-title">
          <h2 id="attractions-title" className="visually-hidden">
            Atrakcje w okolicy
          </h2>
          <Attractions />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
