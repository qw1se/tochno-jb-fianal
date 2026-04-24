import { User } from './authService';
import authService from './authService';

const DEMO_USERS_STORAGE_KEY = 'admin-dashboard-demo-users';
const DEMO_USERS_INITIALIZED_KEY = 'demo-users-initialized';

// Генерация 100 левых пользователей для демонстрации
const generateDemoUsers = (): User[] => {
  const firstNames = [
    'Sarah', 'Michael', 'Emma', 'James', 'Olivia', 'William', 'Sophia', 'Alexander',
    'Isabella', 'Benjamin', 'Mia', 'Daniel', 'Charlotte', 'Matthew', 'Amelia',
    'David', 'Harper', 'Joseph', 'Evelyn', 'Andrew', 'Abigail', 'Joshua', 'Emily',
    'Christopher', 'Elizabeth', 'Anthony', 'Sofia', 'Ryan', 'Avery', 'Nicholas',
    'Ella', 'Kevin', 'Scarlett', 'Brandon', 'Grace', 'Tyler', 'Chloe', 'Jason',
    'Victoria', 'Justin', 'Riley', 'Dylan', 'Aria', 'Nathan', 'Lily', 'Samuel',
    'Aubrey', 'Jonathan', 'Zoey', 'Thomas', 'Hannah', 'Aaron', 'Addison', 'Eric',
    'Layla', 'Bryan', 'Natalie', 'Lucas', 'Madison', 'Mason', 'Lillian', 'Jacob',
    'Brooklyn', 'Ethan', 'Zoe', 'Logan', 'Leah', 'Jack', 'Ellie', 'Luke',
    'Stella', 'Henry', 'Paisley', 'Owen', 'Violet', 'Noah', 'Aurora', 'Liam',
    'Savannah', 'Carter', 'Audrey', 'Isaac', 'Anna', 'Hunter', 'Claire', 'Caleb',
    'Skylar', 'Wyatt', 'Bella', 'Connor', 'Lucy', 'Eli', 'Aaliyah', 'Adam',
    'Madelyn', 'Gabriel', 'Gabriella', 'Christian'
  ];

  const lastNames = [
    'Johnson', 'Chen', 'Williams', 'Brown', 'Davis', 'Garcia', 'Martinez', 'Lopez',
    'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson',
    'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
    'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill',
    'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell',
    'Mitchell', 'Carter', 'Roberts', 'Gomez', 'Phillips', 'Evans', 'Turner', 'Diaz',
    'Parker', 'Cruz', 'Edwards', 'Collins', 'Reyes', 'Stewart', 'Morris', 'Morales',
    'Murphy', 'Cook', 'Rogers', 'Gutierrez', 'Ortiz', 'Morgan', 'Cooper', 'Peterson',
    'Bailey', 'Reed', 'Kelly', 'Howard', 'Ramos', 'Kim', 'Cox', 'Ward', 'Richardson',
    'Watson', 'Brooks', 'Chavez', 'Wood', 'James', 'Bennett', 'Gray', 'Mendoza',
    'Ruiz', 'Hughes', 'Price', 'Alvarez', 'Castillo', 'Sanders', 'Patel', 'Myers',
    'Long', 'Ross', 'Foster', 'Jimenez', 'Powell', 'Jenkins', 'Perry', 'Russell'
  ];

  const companies = [
    'TechCorp', 'Digital Solutions', 'Innovation Labs', 'Future Systems',
    'DataTech', 'Cloud Services', 'Smart Analytics', 'DevOps Pro',
    'WebMasters', 'CodeCraft', 'AppBuilders', 'SysAdmin Inc',
    'CyberSecurity Ltd', 'AI Innovations', 'BlockChain Co', 'FinTech Solutions',
    'HealthTech', 'EduTech Systems', 'Marketing Pro', 'Design Studio',
    'Consulting Group', 'Creative Agency', 'Media Production', 'Sales Force',
    'Customer Success', 'Product Management', 'Engineering Team'
  ];

  const domains = ['tech.com', 'corp.io', 'digital.net', 'solutions.com', 'systems.org'];

  const users: User[] = [];

  for (let i = 0; i < 100; i++) {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[i % lastNames.length];
    const name = `${firstName} ${lastName}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domains[i % domains.length]}`;
    const username = `${firstName.toLowerCase()}${lastName.toLowerCase()}${i}`;
    
    // Генерируем дату регистрации от 30 до 180 дней назад
    const daysAgo = 30 + Math.floor(Math.random() * 150);
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - daysAgo);
    
    // Генерируем дату рождения (20-60 лет назад)
    const birthYear = new Date().getFullYear() - (20 + Math.floor(Math.random() * 40));
    const birthMonth = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const birthDay = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
    
    users.push({
      id: 1000000 + i, // Большие ID для левых пользователей
      name,
      email,
      username,
      role: i % 10 === 0 ? 'admin' : 'user', // 10% админов
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${['6366f1', '8b5cf6', 'ec4899', 'f59e0b', '10b981'][i % 5]}&color=fff`,
      phone: `+1-555-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
      company: {
        name: companies[i % companies.length],
      },
      gender: ['male', 'female', 'other'][i % 3] as 'male' | 'female' | 'other',
      dateOfBirth: `${birthYear}-${birthMonth}-${birthDay}`,
      createdAt: createdAt.toISOString(),
    });
  }

  return users;
};

class UserService {
  // Инициализация левых пользователей при первом запуске
  private initializeDemoUsers(): void {
    const initialized = localStorage.getItem(DEMO_USERS_INITIALIZED_KEY);
    if (!initialized) {
      const demoUsers = generateDemoUsers();
      localStorage.setItem(DEMO_USERS_STORAGE_KEY, JSON.stringify(demoUsers));
      localStorage.setItem(DEMO_USERS_INITIALIZED_KEY, 'true');
    }
  }

  // Получить левых пользователей
  private getDemoUsers(): User[] {
    this.initializeDemoUsers();
    try {
      const stored = localStorage.getItem(DEMO_USERS_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error reading demo users:', error);
    }
    return [];
  }

  // Получить всех пользователей (реальные + левые)
  async getAll(): Promise<User[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Получаем реальных пользователей из authService
    const realUsers = authService.getAllUsers();
    
    // Получаем левых пользователей
    const demoUsers = this.getDemoUsers();
    
    // Объединяем и сортируем по дате создания (новые сверху)
    const allUsers = [...realUsers, ...demoUsers];
    
    return allUsers.sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : a.id;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : b.id;
      return dateB - dateA; // Новые сверху
    });
  }

  // Получить пользователя по ID
  async getById(id: number): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const users = await this.getAll();
    const user = users.find((u) => u.id === id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  // Обновить пользователя
  async update(id: number, userData: Partial<User>): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Пока не реализуем обновление левых пользователей
    // В реальном приложении здесь был бы API запрос
    
    const users = await this.getAll();
    const user = users.find(u => u.id === id);
    if (!user) {
      throw new Error('User not found');
    }
    
    return { ...user, ...userData };
  }

  // Удалить пользователя
  async delete(id: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Удаляем только левых пользователей
    const demoUsers = this.getDemoUsers();
    const filtered = demoUsers.filter(u => u.id !== id);
    localStorage.setItem(DEMO_USERS_STORAGE_KEY, JSON.stringify(filtered));
  }

  // Создать пользователя
  async create(userData: Omit<User, 'id'>): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newUser: User = {
      ...userData,
      id: Date.now(),
      avatar: userData.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=6366f1&color=fff`,
      createdAt: new Date().toISOString(),
    };
    
    // Добавляем к левым пользователям
    const demoUsers = this.getDemoUsers();
    demoUsers.push(newUser);
    localStorage.setItem(DEMO_USERS_STORAGE_KEY, JSON.stringify(demoUsers));
    
    return newUser;
  }
}

export default new UserService();
