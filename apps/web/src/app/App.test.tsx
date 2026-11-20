import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App (esqueleto)', () => {
  it('muestra la marca, el título y el mapa', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'Tastemap.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Your top tables' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Map' })).toBeInTheDocument();
  });

  it('cambia de pestaña entre Ranked y Want to try', async () => {
    render(<App />);
    const want = screen.getByRole('tab', { name: /Want to try/ });
    await userEvent.click(want);
    expect(want).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Nothing on your list yet')).toBeInTheDocument();
  });
});
