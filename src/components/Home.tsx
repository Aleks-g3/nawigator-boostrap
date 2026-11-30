import { Container, Row } from 'react-bootstrap';
import { cards } from '../data/site';
import { HomeCards } from './HomeCards';
import './page.css';

export function Home() {
  return (
    <div>
      <Container>
        <Row className="justify-content-md-center">
          <HomeCards cards={cards} />
        </Row>
      </Container>
    </div>
  );
}

export default Home;
