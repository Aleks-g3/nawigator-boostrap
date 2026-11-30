import { fireEvent, render, screen, waitFor } from '@testing-library/react';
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

  it('mounts only the active gallery until another tab is opened', async () => {
    render(<Gallery />);

    const carousels = screen.getAllByTestId('image-gallery');
    expect(carousels).toHaveLength(1);
    expect(carousels[0].dataset.count).toBe('8');

    fireEvent.click(screen.getByRole('tab', { name: 'Hol' }));

    await waitFor(() =>
      expect(screen.getAllByTestId('image-gallery')).toHaveLength(2),
    );
    const mounted = screen
      .getAllByTestId('image-gallery')
      .map((carousel) => carousel.dataset.count);
    expect(mounted).toEqual(['8', '2']);
  });
});
