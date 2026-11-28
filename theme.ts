export type ThemeName = 'emerald' | 'gold' | 'clay' | 'ocean' | 'midnight' | 'sunset';

export function isThemeName(value: string | null): value is ThemeName {
  return value !== null && Object.prototype.hasOwnProperty.call(THEMES, value);
}

export interface ThemeColors {
  primary: string;
  primaryBg: string; 
  primaryText: string; 
  primaryHover: string;
  primaryBorder: string;
  primaryBorderLight: string;
  primaryBgLight: string;
  gradientTo: string;
  bgGradient: string; 
  accent: string;
}

export const THEMES: Record<ThemeName, { label: string; icon: string; colors: ThemeColors }> = {
  emerald: {
    label: 'Deep Forest & Ivory (සරු)',
    icon: '🌲',
    colors: {
      primary: '#123C24', // Deep Forest Green
      primaryBg: 'bg-[#123C24]',
      primaryText: 'text-[#123C24]',
      primaryHover: 'hover:bg-[#1A4D32]',
      primaryBorder: 'border-[#123C24]',
      primaryBorderLight: 'border-[#123C24]/20',
      primaryBgLight: 'bg-[#123C24]/5',
      gradientTo: 'to-[#1E4D2B]',
      bgGradient: 'from-[#123C24] to-[#1E4D2B]',
      accent: '#DAA520' // Harvest Gold
    }
  },
  gold: {
    label: 'Harvest Gold & Slate (අස්වනු)',
    icon: '🌾',
    colors: {
      primary: '#DAA520', // Harvest Gold
      primaryBg: 'bg-[#DAA520]',
      primaryText: 'text-[#DAA520]',
      primaryHover: 'hover:bg-[#C59010]',
      primaryBorder: 'border-[#DAA520]',
      primaryBorderLight: 'border-[#DAA520]/20',
      primaryBgLight: 'bg-[#DAA520]/5',
      gradientTo: 'to-[#E5B842]',
      bgGradient: 'from-[#DAA520] to-[#E5B842]',
      accent: '#123C24' // Deep Forest Green
    }
  },
  clay: {
    label: 'Clay Soils & Ivory (පස)',
    icon: '🍂',
    colors: {
      primary: '#7D6556', // Clay / Earth
      primaryBg: 'bg-[#7D6556]',
      primaryText: 'text-[#7D6556]',
      primaryHover: 'hover:bg-[#634F43]',
      primaryBorder: 'border-[#7D6556]',
      primaryBorderLight: 'border-[#7D6556]/20',
      primaryBgLight: 'bg-[#7D6556]/5',
      gradientTo: 'to-[#967C6D]',
      bgGradient: 'from-[#7D6556] to-[#967C6D]',
      accent: '#DAA520' // Harvest Gold
    }
  },
  ocean: {
    label: 'Monsoon Slate (දියවර)',
    icon: '💧',
    colors: {
      primary: '#2D5A7B', // Muted Slate Blue
      primaryBg: 'bg-[#2D5A7B]',
      primaryText: 'text-[#2D5A7B]',
      primaryHover: 'hover:bg-[#20435D]',
      primaryBorder: 'border-[#2D5A7B]',
      primaryBorderLight: 'border-[#2D5A7B]/20',
      primaryBgLight: 'bg-[#2D5A7B]/5',
      gradientTo: 'to-[#3B729B]',
      bgGradient: 'from-[#2D5A7B] to-[#3B729B]',
      accent: '#DAA520' // Harvest Gold
    }
  },
  midnight: {
    label: 'Night Sky & Stars (රාත්‍රී)',
    icon: '🌙',
    colors: {
      primary: '#1E3A5F', // Deep Midnight Blue
      primaryBg: 'bg-[#1E3A5F]',
      primaryText: 'text-[#1E3A5F]',
      primaryHover: 'hover:bg-[#2A4A6F]',
      primaryBorder: 'border-[#1E3A5F]',
      primaryBorderLight: 'border-[#1E3A5F]/20',
      primaryBgLight: 'bg-[#1E3A5F]/5',
      gradientTo: 'to-[#2D5A8C]',
      bgGradient: 'from-[#1E3A5F] to-[#2D5A8C]',
      accent: '#FFD700' // Star Gold
    }
  },
  sunset: {
    label: 'Tropical Sunset (සවස)',
    icon: '🌅',
    colors: {
      primary: '#E85D04', // Vibrant Orange
      primaryBg: 'bg-[#E85D04]',
      primaryText: 'text-[#E85D04]',
      primaryHover: 'hover:bg-[#D44D00]',
      primaryBorder: 'border-[#E85D04]',
      primaryBorderLight: 'border-[#E85D04]/20',
      primaryBgLight: 'bg-[#E85D04]/5',
      gradientTo: 'to-[#FA7B18]',
      bgGradient: 'from-[#E85D04] to-[#FA7B18]',
      accent: '#006400' // Deep Green
    }
  }
};
