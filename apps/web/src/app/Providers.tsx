import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { useState, type ReactNode } from 'react';
import type { LibraryGateway } from '@/features/library/gateway';
import { LibraryGatewayProvider } from '@/features/library/gateway-context';
import { createLocalLibraryGateway } from '@/features/library/local-gateway';
import { createQueryClient, createQueryPersister } from './query-client';

interface ProvidersProps {
  children: ReactNode;
  gateway?: LibraryGateway;
}

export function Providers({ children, gateway }: ProvidersProps) {
  const [queryClient] = useState(createQueryClient);
  const [persister] = useState(() => createQueryPersister());
  const [libraryGateway] = useState(() => gateway ?? createLocalLibraryGateway());

  return (
    <PersistQueryClientProvider client={queryClient} persistOptions={{ persister, maxAge: Infinity }}>
      <LibraryGatewayProvider gateway={libraryGateway}>{children}</LibraryGatewayProvider>
    </PersistQueryClientProvider>
  );
}
