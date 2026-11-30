import { Card, Col } from 'react-bootstrap';
import { withBase } from '../lib/paths';
import { imageSize } from '../lib/image';
import type { HomeCard } from '../data/site';

interface HomeCardsProps {
  cards: HomeCard[];
}

export function HomeCards({ cards }: HomeCardsProps) {
  return (
    <>
      {cards.map((card) => {
        const size = imageSize(card.image);
        return (
          <Col md={3} className="mb-4" key={card.title}>
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={withBase(card.image)}
                alt={card.title}
                width={size?.width}
                height={size?.height}
                loading="lazy"
                decoding="async"
                className="card-img"
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{card.title}</Card.Title>
                <Card.Text>{card.text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        );
      })}
    </>
  );
}
