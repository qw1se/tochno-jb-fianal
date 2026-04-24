import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/Layout/DashboardLayout';
import { Notifications } from './components/Notifications';
import orderService from './services/orderService';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProductList from './pages/Products/ProductList';
import ProductDetail from './pages/Products/ProductDetail';
import ProductForm from './pages/Products/ProductForm';
import UserList from './pages/Users/UserList';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import NotificationsPage from './pages/Notifications';
import Settings from './pages/Settings';
import AdminProfile from './pages/Admin/AdminProfile';
import NotFound from './pages/NotFound';

function App() {
  const { initAuth, setTheme, theme } = useStore();

  // Initialize authentication and theme on app mount
  useEffect(() => {
    initAuth();
    
    // Initialize demo orders
    orderService.initializeDemoOrders();
    
    // Initialize unread notifications count (many unread by default)
    if (!localStorage.getItem('unreadNotifications')) {
      localStorage.setItem('unreadNotifications', '15'); // 15 unread notifications initially
      window.dispatchEvent(new Event('notificationsUpdated'));
    }
    
    // Initialize theme from localStorage or system preference
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }
  }, [initAuth, setTheme]);
  
  // Apply theme class to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <Notifications />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/products/create" element={<ProductForm />} />
            <Route path="/products/:id/edit" element={<ProductForm />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin/profile" element={<AdminProfile />} />
          </Route>
        </Route>
        
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
