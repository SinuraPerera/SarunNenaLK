import React from 'react';
import { 
  Sprout, LogIn, LogOut, LayoutDashboard, Globe, Menu, X, Landmark, 
  User as UserIcon, BookOpen, Sparkles, CloudSun, TrendingUp, 
  ShoppingCart, Beaker, Bot, Info, Clock, Phone, ShieldAlert,
  ChevronDown, ChevronUp
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, User } from './types';
import { translations } from './mockData';
import { ThemeName, THEMES } from './theme';

const logoUrl = new URL('./logo.png', import.meta.url).href;

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenAuth: () => void;
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
}

export default function Navbar({
  language,
  setLanguage,
  user,
  setUser,
  currentTab,
  setCurrentTab,
  onOpenAuth,
  theme,
  setTheme
}: NavbarProps) {
  const t = translations[language];
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [desktopMenuOpen, setDesktopMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const themeColors = THEMES[theme].colors;
  const themeOptions: { id: ThemeName; label: string; color: string }[] = [
    { id: 'emerald', label: language === 'si' ? 'වනාන්තරය' : language === 'ta' ? 'காடு' : 'Forest', color: THEMES.emerald.colors.primary },
    { id: 'gold', label: language === 'si' ? 'අස්වැන්න' : language === 'ta' ? 'அறுவடை' : 'Harvest', color: THEMES.gold.colors.primary },
    { id: 'clay', label: language === 'si' ? 'පස' : language === 'ta' ? 'மண்' : 'Earth', color: THEMES.clay.colors.primary },
    { id: 'ocean', label: language === 'si' ? 'දියවර' : language === 'ta' ? 'நீர்வளம்' : 'Monsoon', color: THEMES.ocean.colors.primary },
    { id: 'midnight', label: language === 'si' ? 'රාත්‍රිය' : language === 'ta' ? 'இரவு' : 'Night', color: THEMES.midnight.colors.primary },
    { id: 'sunset', label: language === 'si' ? 'සන්ධ්‍යාව' : language === 'ta' ? 'மாலை' : 'Sunset', color: THEMES.sunset.colors.primary },
  ];

  // Track Collapsible Categories
  const [collapsedCategories, setCollapsedCategories] = React.useState<Record<string, boolean>>({
    agro: false,     // Expanded by default
    markets: false,  // Expanded by default
    services: true   // Collapsed by default
  });

  const toggleCategory = (catId: string) => {
    setCollapsedCategories(prev => ({
      ...prev,
      [catId]: !prev[catId]
    }));
  };

  // Scroll detection
  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const localNavbarText = {
    en: {
      subTagline: 'Smart agricultural solutions for modern farming communities',
      menu: 'Menu',
      signInDesc: 'Sign in to access your farmer dashboard and personalized crops.',
      systemHub: 'System Hub',
      quickControls: 'Quick Controls',
      visualTheme: 'Visual Theme',
      languageLabel: 'Language',
      nationalMetDesk: 'National Met Desk',
      sriLankaTime: 'Sri Lanka Time:',
      nationalHelpline: 'National Helpline:',
      categoriesLabel: 'Explore Categories',
      moreMenu: 'More'
    },
    si: {
      subTagline: 'නවීන ගොවි ප්‍රජාව සඳහා ස්මාර්ට් කෘෂිකාර්මික විසඳුම්',
      menu: 'මෙනුව',
      signInDesc: 'ඔබේ පුද්ගලීකරණය කළ ගොවි පාලක පුවරුව නැරඹීමට සහ බෝග කළමනාකරණයට ඇතුල් වන්න.',
      systemHub: 'පද්ධති මධ්‍යස්ථානය',
      quickControls: 'ක්‍රියාකාරී සැකසුම්',
      visualTheme: 'වර්ණ තේමාව',
      languageLabel: 'භාෂාව',
      nationalMetDesk: 'ජාතික කාලගුණ කවුළුව',
      sriLankaTime: 'ශ්‍රී ලංකා වේලාව:',
      nationalHelpline: 'ජාතික උපකාරක අංකය:',
      categoriesLabel: 'අංශ ගවේෂණය',
      moreMenu: 'තව'
    },
    ta: {
      subTagline: 'நவீன விவசாய சமூகங்களுக்கான ஸ்மார்ட் விவசாய தீர்வுகள்',
      menu: 'பட்டியல்',
      signInDesc: 'உங்கள் தனிப்பயனாக்கப்பட்ட விவசாயி டாஷ்போர்டை அணுக உள்நுழையவும்.',
      systemHub: 'கணினி மையம்',
      quickControls: 'விரைவான கட்டுப்பாடுகள்',
      visualTheme: 'வண்ண தீம்',
      languageLabel: 'மொழி',
      nationalMetDesk: 'தேசிய வானிலை மேசை',
      sriLankaTime: 'இலங்கை நேரம்:',
      nationalHelpline: 'தேசிய உதவி எண்:',
      categoriesLabel: 'வகைகளை ஆராயுங்கள்',
      moreMenu: 'மேலும்'
    }
  }[language] || {
    subTagline: 'Smart agricultural solutions for modern farming communities',
    menu: 'Menu',
    signInDesc: 'Sign in to access your farmer dashboard and personalized crops.',
    systemHub: 'System Hub',
    quickControls: 'Quick Controls',
    visualTheme: 'Visual Theme',
    languageLabel: 'Language',
    nationalMetDesk: 'National Met Desk',
    sriLankaTime: 'Sri Lanka Time:',
    nationalHelpline: 'National Helpline:',
    categoriesLabel: 'Explore Categories',
    moreMenu: 'More'
  };

  // Primary Horizontal Desktop Links
  const navItems = [
    { id: 'landing', label: t.navHome },
    { id: 'prices', label: t.navPrices },
    { id: 'marketplace', label: t.navMarketplace },
    { id: 'fertilizer', label: t.navFertilizer },
    { id: 'about', label: t.navAbout },
  ];

  // Collapsible Navigation Categories for Drawers
  const categories = [
    {
      id: 'agro',
      title: language === 'en' ? '🌾 Agro Hub' : language === 'si' ? '🌾 ගොවි පියස' : '🌾 விவசாய மையம்',
      items: [
        { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard, color: 'text-emerald-400', authRequired: true },
        { id: 'crops', label: t.navCrops, icon: Sprout, color: 'text-emerald-400', authRequired: true },
        { id: 'growguide', label: t.navGrowGuide, icon: BookOpen, color: 'text-emerald-400', authRequired: true },
        { id: 'security', label: t.navSecurity, icon: ShieldAlert, color: 'text-red-400', authRequired: false },
        { id: 'animal', label: t.navAnimal, icon: Sparkles, color: 'text-amber-400', authRequired: true }
      ]
    },
    {
      id: 'markets',
      title: language === 'en' ? '📈 Climate & Rates' : language === 'si' ? '📈 කාලගුණය සහ මිල' : '📈 வானிலை & சந்தை',
      items: [
        { id: 'prices', label: t.navPrices, icon: TrendingUp, color: 'text-rose-400', authRequired: false },
        { id: 'weather', label: t.navWeather, icon: CloudSun, color: 'text-blue-400', authRequired: true },
        { id: 'schemes', label: t.navSchemes, icon: Landmark, color: 'text-amber-400', authRequired: true }
      ]
    },
    {
      id: 'services',
      title: language === 'en' ? '💡 Smart Utilities' : language === 'si' ? '💡 ස්මාර්ට් සේවාවන්' : '💡 ஸ்மார்ட் சேவைகள்',
      items: [
        { id: 'fertilizer', label: t.navFertilizer, icon: Beaker, color: 'text-emerald-400', authRequired: false },
        { id: 'marketplace', label: t.navMarketplace, icon: ShoppingCart, color: 'text-emerald-300', authRequired: false },
        { id: 'advisory', label: t.navAdvisory, icon: Bot, color: 'text-purple-400', authRequired: false },
        { id: 'about', label: t.navAbout, icon: Info, color: 'text-gray-400', authRequired: false }
      ]
    }
  ];

  // Mobile Bottom Tab Bar config
  const mobileBottomItems = user ? [
    { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard },
    { id: 'crops', label: t.navCrops, icon: Sprout },
    { id: 'prices', label: t.navPrices, icon: TrendingUp },
    { id: 'advisory', label: t.navAdvisory, icon: Bot },
  ] : [
    { id: 'landing', label: t.navHome, icon: Sprout },
    { id: 'prices', label: t.navPrices, icon: TrendingUp },
    { id: 'marketplace', label: t.navMarketplace, icon: ShoppingCart },
    { id: 'advisory', label: t.navAdvisory, icon: Bot },
  ];

  const getFilteredCategories = () => {
    return categories.map(cat => ({
      ...cat,
      items: cat.items.filter(item => {
        if (!user && item.authRequired) return false;
        return true;
      })
    })).filter(cat => cat.items.length > 0);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentTab('landing');
  };

  const filteredCategories = getFilteredCategories();

  // Glassmorphic and Scroll Adaptive configuration
  const themeGlow = 
    theme === 'emerald' ? 'shadow-[0_0_20px_rgba(16,185,129,0.15)] border-emerald-500/25' :
    theme === 'gold' ? 'shadow-[0_0_20px_rgba(249,115,22,0.15)] border-orange-500/25' :
    theme === 'clay' ? 'shadow-[0_0_20px_rgba(125,101,86,0.15)] border-amber-700/25' :
    theme === 'midnight' ? 'shadow-[0_0_20px_rgba(45,90,140,0.2)] border-blue-400/25' :
    theme === 'sunset' ? 'shadow-[0_0_20px_rgba(232,93,4,0.18)] border-orange-400/25' :
    'shadow-[0_0_20px_rgba(59,130,246,0.15)] border-blue-500/25';

  return (
    <>
      <nav 
        className={`sticky z-50 transition-all duration-500 border bg-slate-950/45 backdrop-blur-xl ${themeGlow} ${
          scrolled 
            ? 'top-2 mx-2 sm:mx-6 py-2 px-4 rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.8)]' 
            : 'top-4 mx-4 sm:mx-6 lg:mx-8 py-3.5 sm:py-4 px-6 rounded-2xl shadow-2xl'
        }`}
        id="main-sticky-navigation"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between h-14 sm:h-16">
            
            {/* Brand Logo & Tagline */}
            <div 
              onClick={() => setCurrentTab(user ? 'dashboard' : 'landing')} 
              className="flex items-center cursor-pointer group flex-shrink-0 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-xl p-1"
              id="nav-logo-container"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setCurrentTab(user ? 'dashboard' : 'landing');
                }
              }}
            >
              <div className="bg-white/5 p-1.5 sm:p-2 rounded-xl transition-all group-hover:scale-105 border border-white/10 flex-shrink-0">
                <img src={logoUrl} alt="SarunenaLK logo" className="h-6 w-6 sm:h-7 sm:w-7 object-contain" />
              </div>
              <div className="ml-3 hidden sm:block min-w-0">
                <div className="flex items-center space-x-1.5">
                  <span className="font-sans font-black text-base sm:text-lg tracking-tight leading-none text-[#FFFDF7]">
                    {t.title}
                  </span>
                </div>
                <span className="text-[9px] font-medium text-white/50 line-clamp-1 mt-0.5">
                  {localNavbarText.subTagline}
                </span>
              </div>
            </div>

            {/* Desktop Center Links with Clear Active State Indicator */}
            <div className="hidden lg:flex items-center space-x-1" role="tablist" aria-label="Main Navigation">
              {navItems.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setCurrentTab(item.id)}
                    className={`relative px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      isActive 
                        ? 'text-white bg-white/10 border border-white/10 shadow-inner' 
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span 
                        layoutId="activeTabUnderline"
                        className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#F9A825] shadow-[0_0_8px_#F9A825]" 
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Desktop Right Panel (Lang, Portal, System Drawer) */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Quick Language Dropdown */}
              <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 focus-within:ring-2 focus-within:ring-emerald-400">
                <Globe className="h-3.5 w-3.5 text-white/60 mr-1.5" />
                <select
                  value={language}
                  aria-label="Change Language"
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-transparent text-xs font-black text-white focus:outline-none cursor-pointer"
                >
                  <option value="en" className="text-gray-900">EN</option>
                  <option value="si" className="text-gray-900">සිං</option>
                  <option value="ta" className="text-gray-900">தமிழ்</option>
                </select>
              </div>

              {/* Main Auth / Dashboard Quick Portal */}
              {user ? (
                <button
                  onClick={() => setCurrentTab('dashboard')}
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-emerald-950/20 border border-emerald-400/20 hover:scale-[1.02] cursor-pointer"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span>{t.navDashboard}</span>
                </button>
              ) : (
                <button
                  onClick={onOpenAuth}
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-orange-950/20 border border-orange-400/20 hover:scale-[1.02] cursor-pointer"
                >
                  <LogIn className="h-4 w-4" />
                  <span>{t.login}</span>
                </button>
              )}

              {/* Collapsible Drawer Toggle */}
              <button
                id="desktop-menu-toggle"
                onClick={() => setDesktopMenuOpen(!desktopMenuOpen)}
                className="p-2.5 px-3.5 rounded-xl bg-white/5 text-white hover:bg-white/10 transition-all border border-white/10 flex items-center space-x-2 cursor-pointer shadow-sm hover:scale-[1.02]"
                title="Open Navigation Menu"
                aria-expanded={desktopMenuOpen}
                aria-controls="desktop-drawer-panel"
                aria-label="Toggle Desktop Menu"
              >
                <Menu className="h-4 w-4 text-white" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/90">{localNavbarText.menu}</span>
              </button>
            </div>

            {/* Mobile Header Quick Settings (Hamburger fallback) */}
            <div className="flex lg:hidden items-center space-x-1.5">
              <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-2 py-1">
                <Globe className="h-3.5 w-3.5 text-white/60 mr-1" />
                <select
                  value={language}
                  aria-label="Change Language Mobile"
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-transparent text-[10px] sm:text-xs font-black text-white focus:outline-none"
                >
                  <option value="en" className="text-gray-900">EN</option>
                  <option value="si" className="text-gray-900">සිං</option>
                  <option value="ta" className="text-gray-900">தமிழ்</option>
                </select>
              </div>

              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-white hover:bg-white/5 border border-transparent hover:border-white/10 focus:outline-none cursor-pointer"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-menu"
                aria-label="Toggle Mobile Menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Sticky Bottom Floating Glass Navigation Bar for Mobile (Ergonomic Touch Targets) */}
      <div 
        className="lg:hidden fixed bottom-4 left-4 right-4 z-40 rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur-lg shadow-[0_12px_36px_rgba(0,0,0,0.7)] flex items-center justify-around p-1.5 sm:p-2"
        id="mobile-bottom-bar"
        role="navigation"
        aria-label="Mobile Navigation Bar"
      >
        {mobileBottomItems.map((item) => {
          const isActive = currentTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={item.label}
              className={`flex flex-col items-center justify-center flex-1 py-1.5 rounded-xl transition-all duration-200 cursor-pointer min-h-[48px] ${
                isActive 
                  ? 'text-emerald-400 bg-white/[0.04]' 
                  : 'text-white/60 hover:text-white'
              }`}
              title={item.label}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[9px] font-black uppercase tracking-wider mt-1 scale-90">{item.label.split(' ')[0]}</span>
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-emerald-400 mt-0.5 shadow-[0_0_6px_#34D399]" />
              )}
            </button>
          );
        })}
        {/* Mobile Hamburger menu trigger inside bottom tab bar */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          aria-expanded={mobileMenuOpen}
          aria-label="Open categories menu drawer"
          className="flex flex-col items-center justify-center flex-1 py-1.5 rounded-xl text-white/60 hover:text-white transition-all cursor-pointer min-h-[48px]"
          title="Open categories drawer"
        >
          <Menu className="h-5 w-5" />
          <span className="text-[9px] font-black uppercase tracking-wider mt-1 scale-90">{localNavbarText.moreMenu}</span>
        </button>
      </div>

      <AnimatePresence>
        {/* Mobile Drawer (Collapsible Category Accordions) */}
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/75 z-[100] backdrop-blur-sm lg:hidden"
              id="mobile-drawer-backdrop"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className={`fixed right-0 top-0 bottom-0 w-[85%] max-w-sm h-screen ${themeColors.primaryBg} shadow-2xl z-[101] flex flex-col border-l border-white/10 text-white lg:hidden`}
              id="mobile-navigation-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation Menu"
            >
              <div className="p-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="bg-[#FFFDF7] p-1.5 rounded-xl border border-[#F9A825]">
                    <Sprout className={`h-5 w-5 ${themeColors.primaryText}`} />
                  </div>
                  <div>
                    <span className="font-sans font-black text-base tracking-tight leading-none text-[#FFFDF7]">
                      {t.title}
                    </span>
                    <p className="text-[9px] uppercase font-bold text-[#F9A825] tracking-widest leading-none mt-0.5">
                      {t.nationalSmartOS || 'National Smart OS'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-all cursor-pointer"
                  title="Close Menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-5">
                
                {/* User Info / Sign In Panel */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 space-y-3">
                  {user ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="bg-[#FFFDF7] p-2 rounded-xl">
                          <UserIcon className={`h-5 w-5 ${themeColors.primaryText}`} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-[#F9A825] uppercase tracking-wider">{user.role}</p>
                          <p className="text-sm font-black text-white">{user.name}</p>
                          <p className="text-[10px] text-white/60 font-medium">{user.district} District</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          handleLogout();
                          setMobileMenuOpen(false);
                        }}
                        className="p-2 rounded-xl bg-red-600/20 hover:bg-red-600/40 text-red-200 transition-colors cursor-pointer"
                        title={t.logout}
                      >
                        <LogOut className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <p className="text-xs text-white/85 leading-relaxed font-semibold">
                        {localNavbarText.signInDesc}
                      </p>
                      <button
                        onClick={() => {
                          onOpenAuth();
                          setMobileMenuOpen(false);
                        }}
                        className={`flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl bg-[#FFFDF7] ${themeColors.primaryText} font-black text-xs cursor-pointer hover:bg-white transition-all`}
                      >
                        <LogIn className="h-4 w-4" />
                        <span>{t.login}</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Collapsible Categories Navigation */}
                <div className="space-y-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#F9A825] block px-1">
                    {localNavbarText.categoriesLabel}
                  </span>
                  
                  <div className="space-y-2.5">
                    {filteredCategories.map((cat) => {
                      const isCollapsed = collapsedCategories[cat.id];
                      return (
                        <div key={cat.id} className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden shadow-md">
                          <button
                            onClick={() => toggleCategory(cat.id)}
                            className="w-full flex items-center justify-between p-3 px-4 hover:bg-white/10 active:bg-white/15 text-left transition-all duration-150 cursor-pointer"
                          >
                            <span className="text-[11px] font-extrabold uppercase tracking-wider text-white/80">{cat.title}</span>
                            <motion.div
                              animate={{ rotate: isCollapsed ? 0 : 180 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="h-4 w-4 text-white/40" />
                            </motion.div>
                          </button>

                          <AnimatePresence initial={false}>
                            {!isCollapsed && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2, ease: 'easeInOut' }}
                                className="overflow-hidden"
                              >
                                <div className="p-2 pt-0 space-y-1 bg-black/10">
                                  {cat.items.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = currentTab === item.id;
                                    return (
                                      <button
                                        key={item.id}
                                        onClick={() => {
                                          setCurrentTab(item.id);
                                          setMobileMenuOpen(false);
                                        }}
                                        className={`flex items-center space-x-3 w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                                          isActive
                                            ? `bg-[#FFFDF7] ${themeColors.primaryText} font-black shadow-sm`
                                            : 'text-white/80 hover:bg-white/10'
                                        }`}
                                      >
                                        <Icon className={`h-4.5 w-4.5 shrink-0 ${isActive ? themeColors.primaryText : item.color}`} />
                                        <span>{item.label}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Theme & Controller settings */}
                <div className="space-y-3 bg-white/5 p-3.5 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#F9A825] block">
                    {localNavbarText.quickControls}
                  </span>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/70 block uppercase">{localNavbarText.visualTheme}</label>
                    <div className="grid grid-cols-2 gap-2">
                      {themeOptions.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          aria-label={`${localNavbarText.visualTheme}: ${option.label}`}
                          aria-pressed={theme === option.id}
                          onClick={() => setTheme(option.id)}
                          className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 ${theme === option.id ? 'border-white/60 bg-white/15 text-white' : 'border-white/10 bg-black/20 text-white/70 hover:bg-white/10 hover:text-white'}`}
                        >
                          <span className="h-4 w-4 shrink-0 rounded-full border border-white/30 shadow-inner" style={{ backgroundColor: option.color }} />
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-950/40 p-3.5 rounded-2xl border border-emerald-800/40 space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#F9A825] block">
                    {localNavbarText.nationalMetDesk}
                  </span>
                  <div className="flex items-center justify-between text-xs text-white/85">
                    <span className="font-semibold flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-blue-400" /> {localNavbarText.sriLankaTime}
                    </span>
                    <span className="font-mono bg-black/30 px-2 py-0.5 rounded font-black text-[#F9A825]">
                      {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Colombo' })} SLT
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white/85 pt-1.5 border-t border-white/5">
                    <span className="font-semibold flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-emerald-400" /> {localNavbarText.nationalHelpline}
                    </span>
                    <span className="font-bold text-white hover:underline cursor-pointer">
                      1920
                    </span>
                  </div>
                </div>

              </div>

              <div className="p-4 border-t border-white/10 text-center text-[9px] text-white/40 bg-black/10 pb-20">
                <p>© {new Date().getFullYear()} {t.title}</p>
                <p className="mt-0.5 leading-relaxed">{t.ministryCopyright}</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {/* Desktop Hamburger Slide-out Drawer */}
        {desktopMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDesktopMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
              id="desktop-drawer-backdrop"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className={`fixed right-0 top-0 bottom-0 max-w-sm w-full h-screen ${themeColors.primaryBg} shadow-2xl z-[101] flex flex-col border-l border-white/10 text-white`}
              id="desktop-drawer-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation Menu"
            >
              <div className="p-5 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="bg-[#FFFDF7] p-1.5 rounded-xl border border-[#F9A825]">
                    <Sprout className={`h-5 w-5 ${themeColors.primaryText}`} />
                  </div>
                  <div>
                    <span className="font-sans font-black text-lg tracking-tight leading-none text-[#FFFDF7]">
                      {t.title}
                    </span>
                    <p className="text-[10px] uppercase font-bold text-[#F9A825] tracking-widest leading-none mt-0.5">
                      {t.nationalSmartOS || 'National Smart OS'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setDesktopMenuOpen(false)}
                  className="p-1.5 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-all cursor-pointer"
                  title="Close Menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                
                {/* User Portal panel */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3">
                  {user ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="bg-[#FFFDF7] p-2 rounded-xl">
                          <UserIcon className={`h-5 w-5 ${themeColors.primaryText}`} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-[#F9A825] uppercase tracking-wider">{user.role}</p>
                          <p className="text-sm font-black text-white">{user.name}</p>
                          <p className="text-[10px] text-white/60 font-medium">{user.district} District</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          handleLogout();
                          setDesktopMenuOpen(false);
                        }}
                        className="p-2 rounded-xl bg-red-600/20 hover:bg-red-600/40 text-red-200 transition-colors cursor-pointer"
                        title={t.logout}
                      >
                        <LogOut className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <p className="text-xs text-white/85 leading-relaxed font-semibold">
                        {localNavbarText.signInDesc}
                      </p>
                      <button
                        onClick={() => {
                          onOpenAuth();
                          setDesktopMenuOpen(false);
                        }}
                        className={`flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl bg-[#FFFDF7] ${themeColors.primaryText} font-black text-xs cursor-pointer hover:bg-white transition-all`}
                      >
                        <LogIn className="h-4 w-4" />
                        <span>{t.login}</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Collapsible drawer link sections */}
                <div className="space-y-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#F9A825] block px-1">
                    {localNavbarText.categoriesLabel}
                  </span>
                  
                  <div className="space-y-2.5">
                    {filteredCategories.map((cat) => {
                      const isCollapsed = collapsedCategories[cat.id];
                      return (
                        <div key={cat.id} className="bg-white/5 border border-white/5 rounded-2xl overflow-hidden shadow-md">
                          <button
                            onClick={() => toggleCategory(cat.id)}
                            className="w-full flex items-center justify-between p-3 px-4 hover:bg-white/10 active:bg-white/15 text-left transition-all duration-150 cursor-pointer"
                          >
                            <span className="text-[11px] font-extrabold uppercase tracking-wider text-white/80">{cat.title}</span>
                            <motion.div
                              animate={{ rotate: isCollapsed ? 0 : 180 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="h-4 w-4 text-white/40" />
                            </motion.div>
                          </button>

                          <AnimatePresence initial={false}>
                            {!isCollapsed && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2, ease: 'easeInOut' }}
                                className="overflow-hidden"
                              >
                                <div className="p-2 pt-0 space-y-1 bg-black/10">
                                  {cat.items.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = currentTab === item.id;
                                    return (
                                      <button
                                        key={item.id}
                                        onClick={() => {
                                          setCurrentTab(item.id);
                                          setDesktopMenuOpen(false);
                                        }}
                                        className={`flex items-center space-x-3 w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                                          isActive
                                            ? `bg-[#FFFDF7] ${themeColors.primaryText} font-black shadow-sm`
                                            : 'text-white/80 hover:bg-white/10'
                                        }`}
                                      >
                                        <Icon className={`h-4.5 w-4.5 shrink-0 ${isActive ? themeColors.primaryText : item.color}`} />
                                        <span>{item.label}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Theme Selection */}
                <div className="space-y-3 bg-white/5 p-4 rounded-2xl border border-white/10">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#F9A825] block">
                    {localNavbarText.quickControls}
                  </span>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-white/70 block uppercase">{localNavbarText.visualTheme}</label>
                    <div className="grid grid-cols-2 gap-2">
                      {themeOptions.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          aria-label={`${localNavbarText.visualTheme}: ${option.label}`}
                          aria-pressed={theme === option.id}
                          onClick={() => setTheme(option.id)}
                          className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 ${theme === option.id ? 'border-white/60 bg-white/15 text-white' : 'border-white/10 bg-black/20 text-white/70 hover:bg-white/10 hover:text-white'}`}
                        >
                          <span className="h-4 w-4 shrink-0 rounded-full border border-white/30 shadow-inner" style={{ backgroundColor: option.color }} />
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* National Met desk block */}
                <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-800/40 space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#F9A825] block">
                    {localNavbarText.nationalMetDesk}
                  </span>
                  <div className="flex items-center justify-between text-xs text-white/85">
                    <span className="font-semibold flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-blue-400" /> {localNavbarText.sriLankaTime}
                    </span>
                    <span className="font-mono bg-black/30 px-2 py-0.5 rounded font-black text-[#F9A825]">
                      {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Colombo' })} SLT
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white/85 pt-1.5 border-t border-white/5">
                    <span className="font-semibold flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-emerald-400" /> {localNavbarText.nationalHelpline}
                    </span>
                    <span className="font-bold text-white hover:underline cursor-pointer">
                      1920
                    </span>
                  </div>
                </div>

              </div>

              <div className="p-4 border-t border-white/10 text-center text-[9px] text-white/40 bg-black/10">
                <p>© {new Date().getFullYear()} {t.title}</p>
                <p className="mt-0.5 leading-relaxed">{t.ministryCopyright}</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
