import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import { isTokenValid } from '@/utils';

interface AuthState {
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setToken: (token: string) => void;
  clearToken: () => void;
  checkTokenValidity: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      isAuthenticated: false,
      isLoading: false,

      setToken: (token: string) => {
        const isValid = isTokenValid(token);
        set({
          accessToken: isValid ? token : null,
          isAuthenticated: isValid,
          isLoading: false
        });
        if (isValid) {
          try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            if (payload?.exp) {
              const ms = Math.max(0, payload.exp * 1000 - Date.now());
              setTimeout(() => {
                const { accessToken: current } = get();
                if (current && !isTokenValid(current)) {
                  set({ accessToken: null, isAuthenticated: false });
                }
              }, ms + 1000);
            }
          } catch {
            // ignore
          }
        }
      },

      clearToken: () => {
        set({
          accessToken: null,
          isAuthenticated: false,
          isLoading: false
        });
      },

      checkTokenValidity: () => {
        const { accessToken } = get();
        if (!accessToken) {
          set({ isAuthenticated: false });
          return false;
        }

        const isValid = isTokenValid(accessToken);
        if (!isValid) {
          set({
            accessToken: null,
            isAuthenticated: false
          });
        }

        return isValid;
      }
    }),
    {
      name: 'accessToken',
      storage: createJSONStorage(() => ({
        getItem: (name: string) => {
          if (typeof document === 'undefined') return null;
          const match = document.cookie.match(
            new RegExp('(?:^|; )' + encodeURIComponent(name) + '=([^;]*)')
          );
          const token = match ? decodeURIComponent(match[1]) : null;
          if (!token) return null;
          return JSON.stringify({ state: { accessToken: token }, version: 0 });
        },
        setItem: (name: string, value: string) => {
          if (typeof document === 'undefined') return;
          let maxAge: number | undefined;
          try {
            const parsed = JSON.parse(value);
            const token: string | undefined = parsed?.state?.accessToken;
            if (token) {
              const payload = JSON.parse(atob(token.split('.')[1]));
              if (payload?.exp) {
                const seconds = Math.floor(payload.exp - Date.now() / 1000);
                if (seconds > 0) maxAge = seconds;
              }
              const attrs = [
                'Path=/',
                'SameSite=Strict',
                location.protocol === 'https:' ? 'Secure' : undefined,
                maxAge ? `Max-Age=${maxAge}` : undefined
              ].filter(Boolean);
              document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(
                token
              )}; ${attrs.join('; ')}`;
              return;
            }
          } catch {
            // ignore malformed tokens
          }
          // If we reach here, remove cookie
          const attrs = [
            'Path=/',
            'SameSite=Strict',
            'Max-Age=0',
            location.protocol === 'https:' ? 'Secure' : undefined
          ].filter(Boolean);
          document.cookie = `${encodeURIComponent(name)}=; ${attrs.join('; ')}`;
        },
        removeItem: (name: string) => {
          if (typeof document === 'undefined') return;
          const attrs = [
            'Path=/',
            'SameSite=Strict',
            'Max-Age=0',
            location.protocol === 'https:' ? 'Secure' : undefined
          ].filter(Boolean);
          document.cookie = `${encodeURIComponent(name)}=; ${attrs.join('; ')}`;
        }
      })),
      partialize: (state) => ({ accessToken: state.accessToken }),
      onRehydrateStorage: () => (state) => {
        if (state?.accessToken) {
          const isValid = isTokenValid(state.accessToken);
          state.isAuthenticated = isValid;
          if (!isValid) {
            state.accessToken = null;
          }
        }
      }
    }
  )
);
