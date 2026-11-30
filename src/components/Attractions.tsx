import { Button, Card, Col, Container, Row } from 'react-bootstrap';
import { attractions } from '../data/site';
import type { Attraction } from '../data/site';
import { openLink } from '../lib/openLink';
import { withBase } from '../lib/paths';
import { imageSize } from '../lib/image';
import './page.css';

export function Attractions() {
  return (
    <div className="attractions">
      <Container>
        <Row className="justify-content-center">
          <CardsOfAttraction attractions={attractions} />
        </Row>
      </Container>
    </div>
  );
}

interface CardsOfAttractionProps {
  attractions: Attraction[];
}

function CardsOfAttraction({ attractions }: CardsOfAttractionProps) {
  return (
    <>
      {attractions.map((attraction) => {
        const size = imageSize(attraction.image);
        return (
          <Col md={3} className="mb-4" key={attraction.link}>
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={withBase(attraction.image)}
                alt={attraction.title}
                width={size?.width}
                height={size?.height}
                loading="lazy"
                decoding="async"
                className="card-img"
              />
              <Card.Body className="d-flex flex-column justify-content-between">
                <Card.Title>{attraction.title}</Card.Title>
                <Button onClick={() => openLink(attraction.link)}>
                  Dowiedz się więcej
                </Button>
              </Card.Body>
            </Card>
          </Col>
        );
      })}
    </>
  );
}

export default Attractions;
