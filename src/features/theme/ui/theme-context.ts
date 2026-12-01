import { createContext } from 'react';

import type { Theme, ThemeMode } from '@/features/theme/domain/theme-model';

interface ThemeContextValue {
    themeMode: ThemeMode;
    setThemeMode: (mode: ThemeMode) => void;
    activeTheme: Theme;
    setActiveTheme: (theme: Theme) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
