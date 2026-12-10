import type { LibraryEntry } from '@tastemap/shared';

export interface LibraryGateway {
  list(): Promise<LibraryEntry[]>;
}
