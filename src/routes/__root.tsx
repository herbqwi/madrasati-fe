import { useEffect } from 'react';

import type { QueryClient } from '@tanstack/react-query';
import {
  Outlet,
  createRootRouteWithContext,
  redirect
} from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

interface MyRouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: Root,
  beforeLoad: ({ matches }) => {
    const targetRoute = matches[matches.length - 1];
    const routeStaticData: { noProtection?: boolean; isAuthRoute?: boolean } =
      targetRoute?.staticData;
    const isAuthRoute = routeStaticData?.isAuthRoute;

    const isAuthenticated = true;
    if (!isAuthenticated && !isAuthRoute) {
      throw redirect({
        to: '/sign-in',
        replace: true
      });
    }
  }
});

function Root() {
  const { i18n } = useTranslation();
  const dir = i18n.dir();

  useEffect(() => {
    document.documentElement.dir = dir;
  }, [dir]);

  return (
    <div className="flex flex-col w-full" dir={dir}>
      <Outlet />
    </div>
  );
}
