import { useEffect } from 'react';

import type { RouteStaticData } from '@/@types';
import type { QueryClient } from '@tanstack/react-query';
import { Outlet, createRootRouteWithContext, redirect, useLocation, useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { useAuthStore } from '@/stores/auth';

interface MyRouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: Root,
  beforeLoad: ({ matches }) => {
    const targetRoute = matches[matches.length - 1];
    const routeStaticData: RouteStaticData = targetRoute?.staticData;
    const isAuthRoute = routeStaticData?.isAuthRoute;

    const authState = useAuthStore.getState();
    const isAuthenticated = authState.checkTokenValidity();

    if (isAuthenticated) {
      if (isAuthRoute) {
        throw redirect({
          to: '/',
          replace: true
        });
      }
    } else {
      if (!isAuthRoute) {
        throw redirect({
          to: '/sign-in',
          replace: true
        });
      }
    }
  }
});

function Root() {
  const { i18n } = useTranslation();
  const dir = i18n.dir();
  const isLoading = useAuthStore((state) => state.isLoading);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.dir = dir;
  }, [dir]);

  useEffect(() => {
    if (isAuthenticated) {
      if (pathname === '/sign-in') {
        navigate({ to: '/', replace: true });
      }
    } else {
      if (pathname !== '/sign-in') {
        navigate({ to: '/sign-in', replace: true });
      }
    }
  }, [isAuthenticated, pathname, navigate]);

  return (
    <div className="flex flex-col w-full" dir={dir}>
      {!isLoading && <Outlet />}
    </div>
  );
}
