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
      <Navbar />
      <section id="home">
        <Home />
      </section>
      <section id="o-nas">
        <About />
      </section>
      <section id="galeria">
        <Gallery />
      </section>
      <section id="kontakt">
        <Contact />
      </section>
      <section id="attractions">
        <Attractions />
      </section>
      <Footer />
    </div>
  );
}

export default App;
