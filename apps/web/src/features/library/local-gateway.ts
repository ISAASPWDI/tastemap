import type { LibraryEntry } from '@tastemap/shared';
import { buildDemoLibrary } from './demo-data';
import type { LibraryGateway } from './gateway';

export const GUEST_LIBRARY_KEY = 'tastemap-guest-library';

function read(storage: Storage): LibraryEntry[] | null {
  try {
    const parsed: unknown = JSON.parse(storage.getItem(GUEST_LIBRARY_KEY) ?? 'null');
    return Array.isArray(parsed) ? (parsed as LibraryEntry[]) : null;
  } catch {
    return null;
  }
}

export function createLocalLibraryGateway(storage: Storage = localStorage): LibraryGateway {
  return {
    async list() {
      const stored = read(storage);
      if (stored) return stored;
      const seeded = buildDemoLibrary(() => crypto.randomUUID(), new Date());
      storage.setItem(GUEST_LIBRARY_KEY, JSON.stringify(seeded));
      return seeded;
    },
  };
}
