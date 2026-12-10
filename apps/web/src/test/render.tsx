import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { Providers } from '@/app/Providers';
import type { LibraryGateway } from '@/features/library/gateway';
import { createLocalLibraryGateway } from '@/features/library/local-gateway';

export function renderWithProviders(ui: ReactElement, gateway: LibraryGateway = createLocalLibraryGateway()) {
  return render(<Providers gateway={gateway}>{ui}</Providers>);
}

export function gatewayOf(...entries: Awaited<ReturnType<LibraryGateway['list']>>): LibraryGateway {
  return { list: async () => entries };
}
