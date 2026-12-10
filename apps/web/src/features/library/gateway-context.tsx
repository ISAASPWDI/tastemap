import { createContext, useContext, type ReactNode } from 'react';
import type { LibraryGateway } from './gateway';

const LibraryGatewayContext = createContext<LibraryGateway | null>(null);

export function LibraryGatewayProvider({ gateway, children }: { gateway: LibraryGateway; children: ReactNode }) {
  return <LibraryGatewayContext.Provider value={gateway}>{children}</LibraryGatewayContext.Provider>;
}

export function useLibraryGateway(): LibraryGateway {
  const gateway = useContext(LibraryGatewayContext);
  if (!gateway) throw new Error('useLibraryGateway requiere LibraryGatewayProvider');
  return gateway;
}
