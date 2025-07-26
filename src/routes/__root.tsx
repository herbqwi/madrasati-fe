import { useEffect } from 'react';

import type { QueryClient } from '@tanstack/react-query';
import { Outlet, createRootRouteWithContext } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { useTranslation } from 'react-i18next';

import AppHeader from '@/components/core/app-header';
import AppSidebar from '@/components/core/app-sidebar/app-sidebar';
import Layout from '@/components/core/layout';

interface MyRouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: Root
});

function Root() {
  const { i18n } = useTranslation();
  const dir = i18n.dir();

  useEffect(() => {
    document.documentElement.dir = dir;
  }, [dir]);

  return (
    <div className="flex w-full" dir={dir}>
      <AppSidebar />
      <div className="flex w-full flex-col">
        <AppHeader />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
      <TanStackRouterDevtools />
      <Layout />
    </div>
  );
}
