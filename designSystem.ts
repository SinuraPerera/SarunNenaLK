import { ThemeName, THEMES } from './theme';

// 1. Breakpoints
export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
};

// 2. Spacing Scale (Strict 8-Point Grid System & Mapped Tailwind Classes)
export const SPACING = {
  px4: '1',     // 4px  - Micro adjustments, extra tight gaps (e.g. gap-1, p-1)
  px8: '2',     // 8px  - Tight padding, small item gaps (e.g. gap-2, p-2)
  px12: '3',    // 12px - Cozy padding, lists, buttons (e.g. gap-3, p-3)
  px16: '4',    // 16px - Standard block spacing, body padding (e.g. gap-4, p-4)
  px24: '6',    // 24px - Generous card padding, component grids (e.g. gap-6, p-6)
  px32: '8',    // 32px - Section headings, container gaps (e.g. gap-8, p-8)
  px48: '12',   // 48px - Large element gaps, section breaks (e.g. gap-12, p-12)
  px64: '16',   // 64px - Hero page margins, outer layouts (e.g. gap-16, p-16)
  px96: '24',   // 96px - Major block divisions (e.g. gap-24, p-24)
  px128: '32',  // 128px - Ultimate whitespace separation (e.g. gap-32, p-32)
};

// 3. Typography Scale & Hierarchy (Stripe/Apple/Vercel inspired, optimized for modern Agronomic OS)
export const TYPOGRAPHY = {
  fontFamily: {
    sans: 'var(--font-sans, "Inter", ui-sans-serif, system-ui, sans-serif)',
    mono: 'var(--font-mono, "JetBrains Mono", ui-monospace, SFMono-Regular, monospace)',
  },
  
  // Specific semantic typographic layers
  display: 'text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.1] text-[#FAF7F2]',
  hero: 'text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] text-[#FAF7F2]',
  h1: 'text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.2] text-[#FAF7F2]',
  h2: 'text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.25] text-[#FAF7F2]',
  h3: 'text-lg sm:text-xl font-bold tracking-tight leading-[1.35] text-[#FAF7F2]',
  
  // Body text with strict max-w line length constraint for readability
  body: 'text-sm sm:text-base font-normal text-[#94A3B8] leading-[1.625] max-w-prose',
  bodyDense: 'text-sm font-normal text-[#94A3B8] leading-[1.5]',
  
  // Captions & Labels
  caption: 'text-xs text-[#64748B] leading-normal font-normal',
  label: 'text-[11px] font-black uppercase tracking-wider text-[#94A3B8] leading-none',
  button: 'text-xs font-extrabold uppercase tracking-widest text-[#FAF7F2] leading-none',
};

// 4. Border Radius Tokens
export const BORDER_RADIUS = {
  none: 'rounded-none',
  sm: 'rounded-lg',      // 8px
  md: 'rounded-xl',      // 12px
  lg: 'rounded-2xl',     // 16px
  xl: 'rounded-3xl',     // 24px
  '2xl': 'rounded-[32px]', // 32px
  full: 'rounded-full',
};

// 5. Shadows, Elevation, and Glows
export const SHADOWS = {
  none: 'shadow-none',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg border border-white/5 shadow-black/40',
  xl: 'shadow-2xl border border-white/10 shadow-black/80',
  glow: 'shadow-[0_0_20px_rgba(255,255,255,0.05)] border border-white/10',
  cardGlow: 'shadow-[0_12px_40px_-10px_rgba(0,0,0,0.8),_inset_0_1px_1px_rgba(255,255,255,0.05)] border border-white/10',
  buttonGlow: 'shadow-[0_4px_20px_var(--accent-glow)] border border-white/15',
};

// 6. Icon Sizing
export const ICON_SIZING = {
  xs: 'h-3.5 w-3.5',
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
  xl: 'h-7 w-7',
};

// 7. Motion & Transitions
export const MOTION = {
  timing: {
    fast: 'duration-150',
    normal: 'duration-300',
    slow: 'duration-500',
  },
  curve: {
    default: 'ease-in-out',
    out: 'cubic-bezier(0.16, 1, 0.3, 1)', // Custom elegant cubic curve
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  transition: 'transition-all duration-300 ease-out',
};

// 8. Focus and Hover Interaction States
export const INTERACTION = {
  focus: 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500',
  hover: {
    card: 'hover:border-white/15 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.9),_0_0_15px_var(--accent-glow)] transition-all duration-300',
    button: 'hover:shadow-[0_0_25px_var(--primary-color)] hover:-translate-y-0.5 transition-all duration-300',
    interactive: 'hover:bg-white/5 active:scale-[0.98] transition-all duration-150',
  },
};

// 9. Grid and Container system
export const GRID = {
  container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  cols: {
    1: 'grid grid-cols-1',
    2: 'grid grid-cols-1 md:grid-cols-2',
    3: 'grid grid-cols-1 md:grid-cols-3',
    4: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    12: 'grid grid-cols-1 lg:grid-cols-12',
  },
  gap: {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
  },
};

// 10. Color & Surface Tokens (Theme-aware resolver)
export interface ResolvedTheme {
  primary: string;         // e.g., '#123C24'
  primaryHover: string;    // e.g., '#1A4D32'
  appBg: string;           // Slate-based dark background (Avoiding pure black)
  surface: string;         // Lighter Slate Gray surface
  surfaceHover: string;    // hover:border-slate-500/50
  border: string;          // Slate Gray border
  textPrimary: string;     // Warm Ivory (Avoiding pure white)
  textSecondary: string;   // Slate Gray
  accentGlow: string;      // Glow CSS variable
  
  // Semantic Colors
  successBg: string;
  successBorder: string;
  successText: string;
  
  warningBg: string;
  warningBorder: string;
  warningText: string;
  
  dangerBg: string;
  dangerBorder: string;
  dangerText: string;
  
  infoBg: string;
  infoBorder: string;
  infoText: string;
}

export function getThemeTokens(theme: ThemeName): ResolvedTheme {
  const current = THEMES[theme] || THEMES.emerald;
  return {
    primary: current.colors.primary,
    primaryHover: current.colors.primaryHover,
    appBg: '#0B0F19', // Slate Gray-based dark background (Avoiding pure black)
    surface: '#111827', // Slate Gray 900 (Avoiding pure black)
    surfaceHover: 'rgba(148, 163, 184, 0.15)',
    border: 'rgba(148, 163, 184, 0.1)', // Slate Gray border (Avoiding pure white or bright borders)
    textPrimary: '#FAF7F2', // Warm Ivory (Avoiding pure white)
    textSecondary: '#94A3B8', // Slate Gray (Neutral)
    accentGlow: theme === 'emerald' ? 'rgba(18,60,36,0.3)' :
                theme === 'gold' ? 'rgba(218,165,32,0.18)' :
                theme === 'clay' ? 'rgba(125,101,86,0.18)' :
                theme === 'ocean' ? 'rgba(45,90,123,0.18)' :
                theme === 'midnight' ? 'rgba(30,58,95,0.3)' :
                'rgba(232,93,4,0.25)',
                
    successBg: 'rgba(46, 125, 50, 0.06)',
    successBorder: 'rgba(46, 125, 50, 0.2)',
    successText: '#4CAF50', // Natural Green (Avoiding oversaturated greens)
    
    warningBg: 'rgba(217, 119, 6, 0.06)',
    warningBorder: 'rgba(217, 119, 6, 0.2)',
    warningText: '#F59E0B', // Amber
    
    dangerBg: 'rgba(197, 48, 48, 0.06)',
    dangerBorder: 'rgba(197, 48, 48, 0.2)',
    dangerText: '#F87171', // Muted Red
    
    infoBg: 'rgba(45, 90, 123, 0.06)',
    infoBorder: 'rgba(45, 90, 123, 0.2)',
    infoText: '#60A5FA',
  };
}

// 11. Component Class Variants (for Standardized Reuse!)
export const COMPONENT_VARIANTS = {
  // Standardized Card (Refined with Slate border, Warm Ivory text, and Harvest Gold hover glow)
  card: 'bg-[#111827] backdrop-blur-[20px] border border-slate-800/60 text-[#FAF7F2] rounded-[24px] shadow-[0_12px_40px_-10px_rgba(0,0,0,0.8),_inset_0_1px_1px_rgba(255,255,255,0.03)] hover:border-slate-700/60 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.9),_0_0_15px_rgba(218,165,32,0.15)] transition-all duration-300 p-6',
  cardFlat: 'bg-[#111827] border border-slate-800/80 rounded-2xl p-4 transition-all duration-300 text-[#FAF7F2]',
  
  // Standardized Button styles
  buttonPrimary: 'px-6 py-3 bg-gradient-to-r from-[#123C24] to-[#1E4D2B] hover:from-[#1A4D32] hover:to-[#2A6644] text-[#FAF7F2] font-extrabold text-xs uppercase tracking-wider rounded-xl border border-emerald-800/30 shadow-[0_4px_20px_rgba(18,60,36,0.3)] hover:shadow-[0_0_25px_#123C24] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer',
  buttonSecondary: 'px-6 py-3 bg-[#1E293B]/60 hover:bg-[#1E293B] text-[#FAF7F2] font-bold text-xs uppercase tracking-wider rounded-xl border border-slate-700/50 hover:border-slate-600 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer',
  buttonMuted: 'px-4 py-2 bg-[#1E293B]/20 hover:bg-[#1E293B]/40 text-slate-400 hover:text-[#FAF7F2] rounded-lg text-xs transition-all duration-200 cursor-pointer',
  
  // Headings with precise tracking, weight, and Warm Ivory
  heading1: 'text-3xl sm:text-4xl lg:text-5xl font-black text-[#FAF7F2] tracking-tight leading-tight',
  heading2: 'text-2xl sm:text-3xl font-extrabold text-[#FAF7F2] tracking-tight',
  heading3: 'text-lg sm:text-xl font-bold text-[#FAF7F2] tracking-tight',
  
  // Standard Input styles
  input: 'w-full bg-[#111827]/40 backdrop-blur-[8px] border border-slate-700/50 text-[#FAF7F2] rounded-xl py-2.5 px-4 focus:border-[#123C24] focus:outline-none focus:ring-0 focus:shadow-[0_0_15px_rgba(18,60,36,0.2)] transition-all duration-200 placeholder-slate-500 text-sm',
  select: 'w-full bg-[#111827] backdrop-blur-[8px] border border-slate-700/50 text-[#FAF7F2] rounded-xl py-2.5 px-4 focus:border-[#123C24] focus:outline-none focus:shadow-[0_0_15px_rgba(18,60,36,0.2)] transition-all duration-200 text-sm',
  
  // Standard Badges
  badgeSuccess: 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#2E7D32]/10 border border-[#2E7D32]/20 text-[#4CAF50]',
  badgeWarning: 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#D97706]/10 border border-[#D97706]/20 text-[#F59E0B]',
  badgeDanger: 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#C53030]/10 border border-[#C53030]/20 text-[#F87171]',
  badgeInfo: 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-sky-500/10 border border-sky-500/20 text-sky-400',
  
  // Standard Table Styles
  tableHeader: 'bg-[#1E293B]/40 text-[#FAF7F2] border-b border-slate-700/50 text-[11px] font-bold uppercase tracking-wider text-left py-3.5 px-4',
  tableRow: 'border-b border-slate-800/40 hover:bg-[#1E293B]/10 transition-all duration-150',
  tableCell: 'py-3.5 px-4 text-xs text-slate-300 font-medium',
};
