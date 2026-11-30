import { useState, useEffect, useCallback } from 'react';
import { Navbar as BsNavbar, Nav, Container } from 'react-bootstrap';
import { withBase } from '../lib/paths';
import { homeIconImage, logoImage, socials } from '../data/site';
import { SocialButtons } from './SocialButtons';
import './Navbar.css';

const sections = ['home', 'o-nas', 'galeria', 'kontakt', 'attractions'];

export function Navbar() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <header className="App-header">
        <img src={withBase(logoImage)} alt="Logo D.W. Nawigator" />
      </header>
      <div className="sticky-wrapper">
        <BsNavbar expand="sm" className="navbar-sticky">
          <Container>
            <BsNavbar.Toggle aria-controls="responsive-navbar-nav" />
            <BsNavbar.Collapse id="responsive-navbar-nav">
              <div className="d-flex flex-column flex-sm-row w-100 justify-content-center align-items-center gap-1">
                <Nav>
                  <Nav.Link
                    className={active === 'home' ? 'active' : ''}
                    onClick={() => scrollTo('home')}
                  >
                    <img src={withBase(homeIconImage)} alt="Strona główna" />
                  </Nav.Link>
                  <Nav.Link
                    className={active === 'o-nas' ? 'active' : ''}
                    onClick={() => scrollTo('o-nas')}
                  >
                    O nas
                  </Nav.Link>
                  <Nav.Link
                    className={active === 'galeria' ? 'active' : ''}
                    onClick={() => scrollTo('galeria')}
                  >
                    Galeria
                  </Nav.Link>
                  <Nav.Link
                    className={active === 'kontakt' ? 'active' : ''}
                    onClick={() => scrollTo('kontakt')}
                  >
                    Kontakt
                  </Nav.Link>
                  <Nav.Link
                    className={active === 'attractions' ? 'active' : ''}
                    onClick={() => scrollTo('attractions')}
                  >
                    Atrakcje
                  </Nav.Link>
                </Nav>
                <div>
                  <SocialButtons socials={socials} />
                </div>
              </div>
            </BsNavbar.Collapse>
          </Container>
        </BsNavbar>
      </div>
    </>
  );
}

export default Navbar;
