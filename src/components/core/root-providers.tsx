import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { SidebarProvider } from '../ui/sidebar';

const queryClient = new QueryClient();
export function getContext() {
  return {
    queryClient
  };
}

function Provider({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <SidebarProvider>{children}</SidebarProvider>
    </QueryClientProvider>
  );
}

export default { getContext, Provider };
