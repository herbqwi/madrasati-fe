import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { SidebarProvider } from '../ui/sidebar';
import { ThemeProvider } from '@/components/ui/theme-provider';

const queryClient = new QueryClient();
export function getContext() {
  return {
    queryClient
  };
}

function Provider({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <SidebarProvider>
          {children}
        </SidebarProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default { getContext, Provider };
