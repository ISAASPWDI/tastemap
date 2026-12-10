import { useQuery } from '@tanstack/react-query';
import { useLibraryGateway } from './gateway-context';

export const libraryKeys = {
  all: ['library'] as const,
};

export function useLibraryQuery() {
  const gateway = useLibraryGateway();
  return useQuery({ queryKey: libraryKeys.all, queryFn: () => gateway.list() });
}
