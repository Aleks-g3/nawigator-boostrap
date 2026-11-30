import { Button } from 'react-bootstrap';
import { openLink } from '../lib/openLink';
import { withBase } from '../lib/paths';
import type { SocialLink } from '../data/site';

interface SocialButtonsProps {
  socials: SocialLink[];
}

export function SocialButtons({ socials }: SocialButtonsProps) {
  return (
    <>
      {socials.map((social, i) => (
        <Button
          key={i}
          className="social-btn"
          onClick={() => openLink(social.url)}
          aria-label={social.alt}
        >
          <img src={withBase(social.icon)} alt={social.alt} className="social" />
        </Button>
      ))}
    </>
  );
}
