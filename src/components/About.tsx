import { Col, Container, Figure, Row } from 'react-bootstrap';
import { withBase } from '../lib/paths';
import { routeMapImage } from '../data/site';
import './page.css';

export function About() {
  return (
    <div>
      <Container>
        <Row className="justify-content-md-center">
          <Col md={{ span: 4 }}>
            <span>
              Budynek jest położony 15 min od malowniczej plaży. Cicha lokalizacja
              i kolorowe tereny zachęcają również na spacer do lasu. Wieczorami, gdy
              dzieci bawią się na placu zabaw, nasza altanka zaprasza do biesiadnego
              wieczoru z przyjaciółmi.
            </span>
            <p></p>
            <span>
              Dla osób lubiących spędzać aktywnie czas mamy do zaoferowania wiele
              tras rowerowych.
            </span>
          </Col>
        </Row>
        <Row className="justify-content-md-center">
          <Figure>
            <Figure.Image
              width={600}
              src={withBase(routeMapImage)}
              alt="Mapa tras rowerowych w okolicy"
            />
          </Figure>
        </Row>
      </Container>
    </div>
  );
}

export default About;
