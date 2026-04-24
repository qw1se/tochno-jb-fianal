import { useEffect } from 'react';
import { useStore } from '../store/useStore';

export const useTheme = () => {
  const { theme } = useStore();

  useEffect(() => {
    // Применяем тему при загрузке и изменении
    const root = document.documentElement;
    
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return theme;
};
