import { useState, useEffect } from 'react';
import type { MouseEvent } from 'react';
import { Navbar as BsNavbar, Nav, Container } from 'react-bootstrap';
import { withBase } from '../lib/paths';
import { imageSize } from '../lib/image';
import { homeIconImage, logoImage, socials } from '../data/site';
import { SocialButtons } from './SocialButtons';
import './Navbar.css';

const sections = [
  { id: 'home', label: 'Strona główna' },
  { id: 'o-nas', label: 'O nas' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'kontakt', label: 'Kontakt' },
  { id: 'attractions', label: 'Atrakcje' },
] as const;

const NAV_OFFSET = 80;

export function Navbar() {
  const [active, setActive] = useState('home');
  const [expanded, setExpanded] = useState(false);
  const logoSize = imageSize(logoImage);
  const homeIconSize = imageSize(homeIconImage);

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

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNav = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!expanded) return;

    event.preventDefault();
    setExpanded(false);

    // The mobile menu is part of the sticky layout; closing it shrinks the page
    // by the collapse height. Scroll only after the collapse so the anchor lands
    // at the right offset instead of overshooting.
    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const top =
        target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
      window.scrollTo({ top, behavior: 'smooth' });
      history.replaceState(null, '', `#${id}`);
    }, 400);
  };

  return (
    <>
      <header className="App-header">
        <img
          src={withBase(logoImage)}
          alt="Logo D.W. Nawigator"
          width={logoSize?.width}
          height={logoSize?.height}
          decoding="async"
        />
      </header>
      <div className="sticky-wrapper">
        <BsNavbar
          expand="sm"
          expanded={expanded}
          onToggle={setExpanded}
          className="navbar-sticky"
          aria-label="Nawigacja główna"
        >
          <Container>
            <BsNavbar.Toggle aria-controls="responsive-navbar-nav" />
            <BsNavbar.Collapse id="responsive-navbar-nav">
              <div className="d-flex flex-column flex-sm-row w-100 justify-content-center align-items-center gap-1">
                <Nav>
                  <Nav.Link
                    href="#home"
                    onClick={handleNav('home')}
                    aria-label="Strona główna"
                    aria-current={active === 'home' ? 'page' : undefined}
                  >
                    <img
                      src={withBase(homeIconImage)}
                      alt=""
                      width={homeIconSize?.width}
                      height={homeIconSize?.height}
                      decoding="async"
                    />
                  </Nav.Link>
                  {sections.slice(1).map(({ id, label }) => (
                    <Nav.Link
                      key={id}
                      href={`#${id}`}
                      className={active === id ? 'active' : ''}
                      onClick={handleNav(id)}
                      aria-current={active === id ? 'page' : undefined}
                    >
                      {label}
                    </Nav.Link>
                  ))}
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
