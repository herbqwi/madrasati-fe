import { createTRPCProxyClient, httpBatchLink } from '@trpc/client';
import type { inferRouterInputs, inferRouterOutputs } from '@trpc/server';

import type { AppRouter } from '../../../../madrasati-be/src/trpc/router';
import { useAuthStore } from '@/stores/auth';

const TRPC_API_BASE_URL = import.meta.env.DEV
  ? '/trpc'
  : import.meta.env.VITE_TRPC_API_BASE_URL ?? '/trpc';

export const trpc = createTRPCProxyClient<AppRouter>({
  links: [
    httpBatchLink({
      url: TRPC_API_BASE_URL,
      headers: () => {
        const token = useAuthStore.getState().accessToken;
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
          accept: 'application/json'
        };
        if (token) headers.Authorization = `Bearer ${token}`;
        return headers;
      },
      fetch: async (input, init) => {
        const res = await fetch(input, init);
        if (res.status === 401) {
          useAuthStore.getState().clearToken();
        }
        return res;
      }
    })
  ]
});

export type RouterInputs = inferRouterInputs<AppRouter>;
export type RouterOutputs = inferRouterOutputs<AppRouter>;
