import { create } from 'zustand';
import { storage } from '@/utils/storage';
import { STORAGE_KEYS } from '@/utils/constants';
import { authService, LoginCredentials, RegisterData } from '@/services/auth.service';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  isLoading: true,

  initialize: async () => {
    try {
      const token = await storage.getItem<string>(STORAGE_KEYS.AUTH_TOKEN);
      const userData = await storage.getItem<User>(STORAGE_KEYS.USER_DATA);

      if (token && userData) {
        set({ isAuthenticated: true, user: userData, isLoading: false });
      } else {
        set({ isAuthenticated: false, user: null, isLoading: false });
      }
    } catch (error) {
      console.error('Error initializing auth:', error);
      set({ isAuthenticated: false, user: null, isLoading: false });
    }
  },

  login: async (credentials: LoginCredentials) => {
    try {
      const response = await authService.login(credentials);
      await storage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.token);
      await storage.setItem(STORAGE_KEYS.USER_DATA, response.user);
      set({ isAuthenticated: true, user: response.user });
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  register: async (data: RegisterData) => {
    try {
      const response = await authService.register(data);
      await storage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.token);
      await storage.setItem(STORAGE_KEYS.USER_DATA, response.user);
      set({ isAuthenticated: true, user: response.user });
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    }
  },

  logout: async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      await storage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      await storage.removeItem(STORAGE_KEYS.USER_DATA);
      set({ isAuthenticated: false, user: null });
    }
  },
}));

