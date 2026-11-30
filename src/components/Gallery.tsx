import { Col, Container, Row } from 'react-bootstrap';
import { tabs } from '../data/site';
import { CustomTabs } from './CustomTabs';
import './page.css';

export function Gallery() {
  return (
    <div>
      <Container>
        <Row className="justify-content-center">
          <Col>
            <CustomTabs tabs={tabs} />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Gallery;
