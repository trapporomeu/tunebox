import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/api/client';
import { useServerStore } from '@/state/server';

export function useServerHealth() {
  const serverUrl = useServerStore((state) => state.serverUrl);

  return useQuery({
    queryKey: ['server', 'health', serverUrl],
    queryFn: () => apiClient.getHealth(),
    refetchInterval: 30000, // Check every 30 seconds
    retry: 1,
  });
}
