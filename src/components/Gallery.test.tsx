import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Gallery } from './Gallery';

// react-image-gallery renders carousels that need browser layout APIs; stub it
// and assert on the tab structure instead.
vi.mock('react-image-gallery', () => ({
  default: ({ items }: { items?: unknown[] }) => (
    <div data-testid="image-gallery" data-count={items?.length ?? 0} />
  ),
}));

describe('Gallery', () => {
  it('renders one tab per gallery category', () => {
    render(<Gallery />);
    expect(screen.getByRole('tab', { name: 'Pokoje' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Hol' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Kuchnia' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Otoczenie' })).toBeInTheDocument();
  });

  it('renders a gallery carousel for each tab with the correct photo count', () => {
    render(<Gallery />);
    const carousels = screen.getAllByTestId('image-gallery');
    expect(carousels).toHaveLength(4);
    // rooms: 8, hall: 2, kitchen: 3, surroundings: 7
    expect(carousels.map((c) => c.dataset.count)).toEqual([
      '8',
      '2',
      '3',
      '7',
    ]);
  });
});
