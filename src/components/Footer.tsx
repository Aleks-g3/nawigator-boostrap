import { Container } from 'react-bootstrap';
import { socials } from '../data/site';
import { SocialButtons } from './SocialButtons';

/**
 * Site footer. The original `Footer` component returned `null`; it now renders
 * the social buttons so the social links remain reachable outside the navbar.
 */
export function Footer() {
  return (
    <footer className="py-4">
      <Container>
        <SocialButtons socials={socials} />
      </Container>
    </footer>
  );
}

export default Footer;
