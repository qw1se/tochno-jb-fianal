import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import authService, { User, LoginCredentials, RegisterData } from '../services/authService';

interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  timestamp: number;
}

interface Store {
  user: User | null;
  token: string | null;
  theme: 'light' | 'dark';
  notifications: Notification[];
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  addNotification: (type: Notification['type'], message: string) => void;
  removeNotification: (id: string) => void;
  initAuth: () => void;
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      theme: 'light',
      notifications: [],
      
      login: async (credentials: LoginCredentials) => {
        try {
          const { user, token } = await authService.login(credentials);
          // Сохраняем в localStorage через authService
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));
          set({ user, token });
          get().addNotification('success', `Welcome back, ${user.name}!`);
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Login failed';
          get().addNotification('error', message);
          throw error;
        }
      },
      
      register: async (data: RegisterData) => {
        try {
          const { user, token } = await authService.register(data);
          // Сохраняем в localStorage через authService
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));
          set({ user, token });
          get().addNotification('success', `Welcome, ${user.name}! Your account has been created.`);
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Registration failed';
          get().addNotification('error', message);
          throw error;
        }
      },
      
      logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({ user: null, token: null });
        get().addNotification('info', 'You have been logged out successfully');
      },

      updateUser: (user: User) => {
        localStorage.setItem('user', JSON.stringify(user));
        set({ user });
        
        // Также обновить пользователя в authService
        const usersKey = 'admin-dashboard-users';
        try {
          const stored = localStorage.getItem(usersKey);
          if (stored) {
            const usersData = JSON.parse(stored);
            if (usersData[user.email]) {
              usersData[user.email].user = user;
              localStorage.setItem(usersKey, JSON.stringify(usersData));
            }
          }
        } catch (error) {
          console.error('Error updating user in storage:', error);
        }
      },
      
      toggleTheme: () => {
        const currentTheme = get().theme;
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        set({ theme: newTheme });
        
        // Apply theme to document
        if (newTheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
      
      setTheme: (theme: 'light' | 'dark') => {
        set({ theme });
        
        // Apply theme to document
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
      
      addNotification: (type: Notification['type'], message: string) => {
        const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const notification: Notification = {
          id,
          type,
          message,
          timestamp: Date.now(),
        };
        
        set((state) => ({
          notifications: [...state.notifications, notification],
        }));
        
        // Auto remove notification after 5 seconds
        setTimeout(() => {
          get().removeNotification(id);
        }, 5000);
      },
      
      removeNotification: (id: string) => {
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        }));
      },
      
      initAuth: () => {
        // Загружаем из localStorage
        const savedToken = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');
        
        if (savedToken && savedUser) {
          try {
            const user = JSON.parse(savedUser);
            set({ user, token: savedToken });
          } catch (error) {
            console.error('Failed to parse saved user:', error);
            localStorage.removeItem('token');
            localStorage.removeItem('user');
          }
        }
        
        // Устанавливаем светлую тему по умолчанию
        set({ theme: 'light' });
        document.documentElement.classList.remove('dark');
      },
    }),
    {
      name: 'admin-dashboard-storage',
      partialize: (state) => ({ 
        user: state.user,
        token: state.token,
        theme: state.theme,
      }),
    }
  )
);
