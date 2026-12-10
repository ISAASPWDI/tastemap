import { describe, expect, it } from 'vitest';
import { createLocalLibraryGateway, GUEST_LIBRARY_KEY } from './local-gateway';

describe('LocalLibraryGateway', () => {
  it('siembra los datos de ejemplo una sola vez y luego los reutiliza', async () => {
    const gateway = createLocalLibraryGateway(localStorage);
    const first = await gateway.list();
    expect(first).toHaveLength(11);
    expect(JSON.parse(localStorage.getItem(GUEST_LIBRARY_KEY)!)).toEqual(first);
    expect(await gateway.list()).toEqual(first);
  });

  it('respeta una biblioteca vacía guardada', async () => {
    localStorage.setItem(GUEST_LIBRARY_KEY, '[]');
    expect(await createLocalLibraryGateway(localStorage).list()).toEqual([]);
  });

  it('vuelve a sembrar si lo guardado está corrupto', async () => {
    localStorage.setItem(GUEST_LIBRARY_KEY, '{no-json');
    expect(await createLocalLibraryGateway(localStorage).list()).toHaveLength(11);
  });
});
