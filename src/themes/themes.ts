import type { ThemeConfig } from '../types/portfolio';

export const themes: Record<string, ThemeConfig> = {
  minimal: {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean black and white professional design',
    colors: {
      primary: '#1F2937',
      secondary: '#6B7280',
      accent: '#374151',
      background: '#FFFFFF',
      text: '#111827'
    },
    fonts: {
      heading: "'Inter', sans-serif",
      body: "'Inter', sans-serif"
    }
  },
  
  professional: {
    id: 'professional',
    name: 'Professional',
    description: 'Classic navy and gray business theme',
    colors: {
      primary: '#1E3A8A',
      secondary: '#475569',
      accent: '#334155',
      background: '#F8FAFC',
      text: '#0F172A'
    },
    fonts: {
      heading: "'Roboto', sans-serif",
      body: "'Open Sans', sans-serif"
    }
  },
  
  executive: {
    id: 'executive',
    name: 'Executive',
    description: 'Sophisticated charcoal and slate design',
    colors: {
      primary: '#0F172A',
      secondary: '#334155',
      accent: '#64748B',
      background: '#F1F5F9',
      text: '#1E293B'
    },
    fonts: {
      heading: "'Lato', sans-serif",
      body: "'Lato', sans-serif"
    }
  },
  
  corporate: {
    id: 'corporate',
    name: 'Corporate',
    description: 'Traditional dark blue corporate style',
    colors: {
      primary: '#1E40AF',
      secondary: '#64748B',
      accent: '#475569',
      background: '#FAFAFA',
      text: '#0F172A'
    },
    fonts: {
      heading: "'Montserrat', sans-serif",
      body: "'Open Sans', sans-serif"
    }
  }
};

export const getTheme = (themeId: string, isDark: boolean = false): ThemeConfig => {
  const theme = themes[themeId] || themes.minimal;
  
  if (isDark && themeId !== 'modern') {
    return {
      ...theme,
      colors: {
        ...theme.colors,
        background: '#0F172A',
        text: '#F1F5F9',
        secondary: '#94A3B8'
      }
    };
  }
  
  return theme;
};

export default themes;
