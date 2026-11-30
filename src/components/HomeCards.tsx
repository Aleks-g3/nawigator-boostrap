import { Card, Col } from 'react-bootstrap';
import { withBase } from '../lib/paths';
import type { HomeCard } from '../data/site';

interface HomeCardsProps {
  cards: HomeCard[];
}

export function HomeCards({ cards }: HomeCardsProps) {
  return (
    <>
      {cards.map((card, i) => (
        <Col md={3} className="mb-4" key={i}>
          <Card className="h-100">
            <Card.Img
              variant="top"
              src={withBase(card.image)}
              alt={card.title}
              className="card-img"
            />
            <Card.Body className="d-flex flex-column">
              <Card.Title>{card.title}</Card.Title>
              <Card.Text>{card.text}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </>
  );
}
