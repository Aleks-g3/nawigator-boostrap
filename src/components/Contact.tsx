import { Col, Container, Row } from 'react-bootstrap';
import { contact } from '../data/site';
import type { ContactInfo } from '../data/site';
import Map from './Map';
import './page.css';

export function Contact() {
  return (
    <div>
      <Container>
        <ContactInfo contact={contact} />
        <Map info={contact} />
      </Container>
    </div>
  );
}

interface ContactInfoProps {
  contact: ContactInfo;
}

function ContactInfo({ contact }: ContactInfoProps) {
  const lines = [contact.name, contact.street, contact.city, contact.phone];
  return (
    <>
      {lines.map((info, i) => (
        <Row className="justify-content-md-center" key={i}>
          <Col md={{ span: 4 }}>
            <span>{info}</span>
          </Col>
        </Row>
      ))}
    </>
  );
}

export default Contact;
