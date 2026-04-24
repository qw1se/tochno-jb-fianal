export interface User {
  id: number;
  name: string;
  email: string;
  username: string;
  role?: 'admin' | 'manager' | 'user';
  avatar?: string;
  phone?: string;
  company?: {
    name: string;
  };
  gender?: 'male' | 'female' | 'other';
  dateOfBirth?: string; // YYYY-MM-DD format
  createdAt?: string; // ISO date string
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  username: string;
  password: string;
  role: 'admin' | 'user';
  phone?: string;
  gender?: 'male' | 'female' | 'other';
  dateOfBirth?: string;
}

const USERS_STORAGE_KEY = 'admin-dashboard-users';
const AUTH_TOKEN_KEY = 'authToken';
const CURRENT_USER_KEY = 'currentUser';

class AuthService {
  // Получить всех зарегистрированных пользователей
  private getUsers(): Map<string, { user: User; password: string }> {
    try {
      const stored = localStorage.getItem(USERS_STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        return new Map(Object.entries(data));
      }
    } catch (error) {
      console.error('Error reading users from localStorage:', error);
    }
    return new Map();
  }

  // Сохранить пользователей
  private saveUsers(users: Map<string, { user: User; password: string }>): void {
    try {
      const data = Object.fromEntries(users);
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving users to localStorage:', error);
    }
  }

  // Симуляция логина
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const users = this.getUsers();
    const userData = users.get(credentials.email);
    
    // Проверяем, есть ли пользователь и совпадает ли пароль
    if (userData && userData.password === credentials.password) {
      const mockToken = `mock-jwt-token-${Date.now()}`;
      
      localStorage.setItem(AUTH_TOKEN_KEY, mockToken);
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData.user));
      
      return { user: userData.user, token: mockToken };
    }
    
    throw new Error('Invalid email or password. Please register first.');
  }

  // Симуляция регистрации
  async register(data: RegisterData): Promise<{ user: User; token: string }> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const users = this.getUsers();
    
    // Проверяем, не существует ли уже пользователь с таким email
    if (users.has(data.email)) {
      throw new Error('User with this email already exists');
    }
    
    const mockToken = `mock-jwt-token-${Date.now()}`;
    const mockUser: User = {
      id: Date.now(),
      name: data.name,
      email: data.email,
      username: data.username,
      role: data.role,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=6366f1&color=fff`,
      phone: data.phone,
      gender: data.gender,
      dateOfBirth: data.dateOfBirth,
      createdAt: new Date().toISOString(),
    };
    
    // Сохраняем пользователя
    users.set(data.email, { user: mockUser, password: data.password });
    this.saveUsers(users);
    
    localStorage.setItem(AUTH_TOKEN_KEY, mockToken);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(mockUser));
    
    return { user: mockUser, token: mockToken };
  }

  // Выход
  logout(): void {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(CURRENT_USER_KEY);
  }

  // Получить текущего пользователя
  getCurrentUser(): User | null {
    const userStr = localStorage.getItem(CURRENT_USER_KEY);
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  }

  // Проверка авторизации
  isAuthenticated(): boolean {
    return !!localStorage.getItem(AUTH_TOKEN_KEY);
  }

  // Получить токен
  getToken(): string | null {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  }

  // Получить всех пользователей (для админа)
  getAllUsers(): User[] {
    const users = this.getUsers();
    return Array.from(users.values()).map(u => u.user);
  }
}

export default new AuthService();
