import { Auth0Provider } from '@auth0/auth0-react';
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
          <Auth0Provider
            domain="dev-bu4tc87s4izht2uh.us.auth0.com"
            clientId="9hZCutpsWVgxjXLkSONDlC0Win1a6MPj"
            authorizationParams={{
              redirect_uri: window.location.origin
            }}
          >
            {children}
          </Auth0Provider>
        </SidebarProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default { getContext, Provider };
