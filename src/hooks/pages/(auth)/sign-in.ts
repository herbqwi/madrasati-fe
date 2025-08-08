import { useAuthStore } from '@/stores/auth';

export const useSignIn = () => {
  const {
    accessToken,
    isAuthenticated,
    isLoading,
    setToken,
    clearToken,
    checkTokenValidity
  } = useAuthStore();

  const login = (token: string) => {
    setToken(token);
  };

  const logout = () => {
    clearToken();
  };

  return {
    accessToken,
    isAuthenticated,
    isLoading,
    login,
    logout,
    checkTokenValidity
  };
};
