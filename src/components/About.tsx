import { Col, Container, Figure, Row } from 'react-bootstrap';
import { withBase } from '../lib/paths';
import { heightForWidth, imageSize } from '../lib/image';
import { routeMapImage } from '../data/site';
import './page.css';

export function About() {
  const routeSize = imageSize(routeMapImage);

  return (
    <div>
      <Container>
        <Row className="justify-content-md-center">
          <Col md={{ span: 4 }}>
            <p className="about-text">
              Budynek jest położony 15 min od malowniczej plaży. Cicha lokalizacja
              i kolorowe tereny zachęcają również na spacer do lasu. Wieczorami, gdy
              dzieci bawią się na placu zabaw, nasza altanka zaprasza do biesiadnego
              wieczoru z przyjaciółmi.
            </p>
            <p className="about-text">
              Dla osób lubiących spędzać aktywnie czas mamy do zaoferowania wiele
              tras rowerowych.
            </p>
          </Col>
        </Row>
        <Row className="justify-content-md-center">
          <Figure>
            <Figure.Image
              width={600}
              height={heightForWidth(routeMapImage, 600) ?? routeSize?.height}
              src={withBase(routeMapImage)}
              alt="Mapa tras rowerowych w okolicy"
              loading="lazy"
              decoding="async"
            />
          </Figure>
        </Row>
      </Container>
    </div>
  );
}

export default About;
