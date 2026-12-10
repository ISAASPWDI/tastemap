import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { QueryClient } from '@tanstack/react-query';

export const QUERY_CACHE_KEY = 'tastemap-query-cache';

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: Infinity, gcTime: Infinity, retry: 1, refetchOnWindowFocus: false },
    },
  });
}

export function createQueryPersister(storage: Storage = localStorage) {
  return createSyncStoragePersister({ storage, key: QUERY_CACHE_KEY });
}
