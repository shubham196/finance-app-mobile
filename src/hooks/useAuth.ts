import { useAuthStore } from '@/store/auth.store';

export const useAuth = () => {
  const { isAuthenticated, user, isLoading, login, register, logout } = useAuthStore();

  return {
    isAuthenticated,
    user,
    isLoading,
    login,
    register,
    logout,
  };
};

