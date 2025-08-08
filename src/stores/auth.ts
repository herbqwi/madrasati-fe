// stores/auth-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setToken: (token: string) => void;
  clearToken: () => void;
  checkTokenValidity: () => boolean;
}

const isTokenValid = (token: string): boolean => {
  try {
    // Decode JWT payload (without verification - just to check expiry)
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Date.now() / 1000;

    // Check if token is expired
    if (payload.exp && payload.exp < currentTime) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
};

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
      name: 'auth-storage',
      partialize: (state) => ({ accessToken: state.accessToken }),
      onRehydrateStorage: () => (state) => {
        // Check token validity on app load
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
