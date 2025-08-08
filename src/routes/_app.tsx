import { Outlet, createFileRoute } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';

import { AppHeader, AppSidebar, Layout } from '@/components/core';

export const Route = createFileRoute('/_app')({
  component: RouteComponent
});

function RouteComponent() {
  return (
    <>
      <AppHeader />
      <div className="flex w-full h-full">
        <AppSidebar />
        <main className="flex-1 p-6 overflow-y-auto h-[calc(100vh-64px)]">
          <Outlet />
        </main>
      </div>
      <TanStackRouterDevtools />
      <Layout />
    </>
  );
}
