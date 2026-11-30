import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from './App';

// The leaflet map requires browser APIs unavailable in jsdom, so it is replaced
// with an empty stub for the full-app render test.
vi.mock('./components/Map', () => ({
  default: () => null,
}));

// react-image-gallery renders carousels that need browser layout APIs.
vi.mock('react-image-gallery', () => ({
  default: ({ items }: { items?: unknown[] }) => (
    <div data-testid="image-gallery" data-count={items?.length ?? 0} />
  ),
}));

describe('App', () => {
  it('renders the navigation section labels', () => {
    render(<App />);
    expect(screen.getByText('O nas')).toBeInTheDocument();
    expect(screen.getByText('Galeria')).toBeInTheDocument();
    expect(screen.getByText('Kontakt')).toBeInTheDocument();
    expect(screen.getByText('Atrakcje')).toBeInTheDocument();
  });

  it('exposes landmarks, a skip link and a level-one heading', () => {
    render(<App />);
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Przejdź do treści' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'D.W. Nawigator',
    );
    expect(
      screen.getByRole('heading', { name: 'Galeria zdjęć' }),
    ).toBeInTheDocument();
  });

  it('turns navigation links into real hash links', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'Galeria' })).toHaveAttribute(
      'href',
      '#galeria',
    );
    expect(
      screen.getByRole('link', { name: 'Strona główna' }),
    ).toHaveAttribute('href', '#home');
  });

  it('renders the guesthouse contact information', () => {
    render(<App />);
    expect(screen.getByText('D.W. Nawigator')).toBeInTheDocument();
    expect(screen.getByText('ul. Nowa 70')).toBeInTheDocument();
    expect(screen.getByText('80-105 Ostrowo')).toBeInTheDocument();
    expect(screen.getByText('kom. 506-211-876')).toBeInTheDocument();
  });

  it('renders the home and attraction cards', () => {
    render(<App />);
    expect(screen.getByText('PLAC ZABAW')).toBeInTheDocument();
    expect(screen.getByText('WSPÓLNA KUCHNIA')).toBeInTheDocument();
    expect(screen.getByText('PARKING')).toBeInTheDocument();
    expect(screen.getByText('LATARNIA MORSKA W ROZERWIU')).toBeInTheDocument();
  });
});
