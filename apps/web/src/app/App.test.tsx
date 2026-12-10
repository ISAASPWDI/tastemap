import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { gatewayOf, renderWithProviders } from '@/test/render';
import { App } from './App';

async function rankedNames() {
  const list = await screen.findByRole('list', { name: 'Ranked places' });
  return within(list)
    .getAllByRole('listitem')
    .map((li) => li.querySelector('p')!.textContent);
}

describe('App en modo invitado', () => {
  it('muestra la marca, el título y el mapa', () => {
    renderWithProviders(<App />);
    expect(screen.getByRole('link', { name: 'Tastemap.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Your top tables' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Map' })).toBeInTheDocument();
  });

  it('carga los datos de ejemplo de Londres ordenados por ranking', async () => {
    renderWithProviders(<App />);
    expect(await rankedNames()).toEqual(['Brat', 'Tayyabs', 'St. JOHN', 'Padella', 'BAO', 'Dishoom', 'Xu']);
    expect(screen.getByText('11 places · 7 ranked')).toBeInTheDocument();
    expect(screen.getByText('London')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Ranked 7' })).toHaveAttribute('aria-selected', 'true');
  });

  it('cambia a Want to try', async () => {
    renderWithProviders(<App />);
    await userEvent.click(await screen.findByRole('tab', { name: 'Want to try 4' }));
    const list = screen.getByRole('list', { name: 'Places to try' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(4);
    expect(within(list).getAllByLabelText('Want to try')).toHaveLength(4);
  });

  it('filtra por cocina conservando el número de ranking', async () => {
    renderWithProviders(<App />);
    await userEvent.click(await screen.findByRole('button', { name: 'Taiwanese' }));
    expect(await rankedNames()).toEqual(['BAO', 'Xu']);
    expect(screen.getByLabelText('Rank 5')).toBeInTheDocument();
    expect(screen.getByLabelText('Rank 7')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'All' }));
    expect(await rankedNames()).toHaveLength(7);
  });

  it('busca por nombre o barrio sin importar acentos ni mayúsculas', async () => {
    renderWithProviders(<App />);
    const search = screen.getByRole('searchbox', { name: 'Search your places' });
    await userEvent.type(search, 'SHOREDÍTCH');
    expect(await rankedNames()).toEqual(['Brat']);

    await userEvent.clear(search);
    await userEvent.type(search, 'zzz');
    expect(await screen.findByText('No matches')).toBeInTheDocument();
  });

  it('muestra estados vacíos sin lugares', async () => {
    renderWithProviders(<App />, gatewayOf());
    expect(await screen.findByText('No ranked places yet')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('tab', { name: 'Want to try 0' }));
    expect(screen.getByText('Nothing on your list yet')).toBeInTheDocument();
  });
});
