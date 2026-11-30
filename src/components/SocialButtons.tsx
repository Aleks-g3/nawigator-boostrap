import { Button } from 'react-bootstrap';
import { openLink } from '../lib/openLink';
import { withBase } from '../lib/paths';
import { imageSize } from '../lib/image';
import type { SocialLink } from '../data/site';

interface SocialButtonsProps {
  socials: SocialLink[];
}

export function SocialButtons({ socials }: SocialButtonsProps) {
  return (
    <>
      {socials.map((social) => {
        const size = imageSize(social.icon);
        return (
          <Button
            key={social.url}
            className="social-btn"
            onClick={() => openLink(social.url)}
            aria-label={social.alt}
          >
            <img
              src={withBase(social.icon)}
              alt=""
              width={size?.width}
              height={size?.height}
              loading="lazy"
              decoding="async"
              className="social"
            />
          </Button>
        );
      })}
    </>
  );
}
