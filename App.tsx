import React, { useState } from 'react';
import { 
  Sprout, LayoutDashboard, CloudSun, TrendingUp, Landmark, 
  ShoppingCart, Beaker, Bot, Info, LogOut, LogIn, Menu, Globe, User as UserIcon, ShieldCheck, BookOpen, Sparkles, ShieldAlert,
  ChevronDown, ChevronUp
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

import { Language, User, Crop } from './types';
import { MOCK_CROPS, translations } from './mockData';

// Component Imports
import Navbar from './Navbar';
import LandingPage from './LandingPage';
import DashboardOverview from './DashboardOverview';
import CropMonitoring from './CropMonitoring';
import WeatherWidget from './WeatherWidget';
import MarketPricesView from './MarketPricesView';
import GovSchemes from './GovSchemes';
import Marketplace from './Marketplace';
import AdvisoryChat from './AdvisoryChat';
import FertilizerCalculator from './FertilizerCalculator';
import AboutContact from './AboutContact';
import AuthModal from './AuthModal';
import Footer from './Footer';
import GrowGuides from './GrowGuides';
import AnimalHusbandry from './AnimalHusbandry';
import PlantSecurity from './PlantSecurity';
import ShowcaseView from './ShowcaseView';
import { isThemeName, ThemeName, THEMES } from './theme';
import { getThemeTokens, COMPONENT_VARIANTS } from './designSystem';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('sarunena_language');
      return (saved as Language) || 'en';
    } catch {
      return 'en';
    }
  });

  React.useEffect(() => {
    try {
      localStorage.setItem('sarunena_language', language);
    } catch (e) {
      // Silent localStorage failure
    }
  }, [language]);

  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = sessionStorage.getItem('sarunena_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [currentTab, setCurrentTab] = useState<string>('landing');
  const [crops, setCrops] = useState<Crop[]>(() => {
    try {
      const saved = localStorage.getItem('sarunena_crops');
      return saved ? JSON.parse(saved) : MOCK_CROPS;
    } catch {
      return MOCK_CROPS;
    }
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeName>(() => {
    try {
      const saved = localStorage.getItem('sarunena_theme');
      return isThemeName(saved) ? saved : 'emerald';
    } catch {
      return 'emerald';
    }
  });

  React.useEffect(() => {
    try {
      localStorage.setItem('sarunena_theme', theme);
    } catch (e) {
      // Silent localStorage failure
    }
  }, [theme]);

  React.useEffect(() => {
    try {
      if (user) {
        sessionStorage.setItem('sarunena_user', JSON.stringify(user));
      } else {
        sessionStorage.removeItem('sarunena_user');
      }
    } catch (e) {
      // Silent localStorage failure
    }
  }, [user]);

  React.useEffect(() => {
    try {
      localStorage.setItem('sarunena_crops', JSON.stringify(crops));
    } catch (e) {
      // Silent localStorage failure
    }
  }, [crops]);

  const t = translations[language];

  // Collapsible categories state for desktop sidebar
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({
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

  const sidebarCategories = [
    {
      id: 'agro',
      title: language === 'en' ? '🌿 Agro Registry' : language === 'si' ? '🌿 ගොවි පියස' : '🌿 விவசாய மையம்',
      items: [
        { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard, color: 'text-emerald-400' },
        { id: 'crops', label: t.navCrops, icon: Sprout, color: 'text-emerald-400' },
        { id: 'growguide', label: t.navGrowGuide, icon: BookOpen, color: 'text-emerald-400' },
        { id: 'security', label: t.navSecurity, icon: ShieldAlert, color: 'text-red-400' },
        { id: 'animal', label: t.navAnimal, icon: Sparkles, color: 'text-amber-400' }
      ]
    },
    {
      id: 'markets',
      title: language === 'en' ? '📈 Climate & Rates' : language === 'si' ? '📈 කාලගුණය සහ මිල' : '📈 வானிலை & சந்தை',
      items: [
        { id: 'prices', label: t.navPrices, icon: TrendingUp, color: 'text-rose-400' },
        { id: 'weather', label: t.navWeather, icon: CloudSun, color: 'text-blue-400' },
        { id: 'schemes', label: t.navSchemes, icon: Landmark, color: 'text-amber-400' }
      ]
    },
    {
      id: 'services',
      title: language === 'en' ? '💡 Smart Utilities' : language === 'si' ? '💡 ස්මාර්ට් සේවාවන්' : '💡 ஸ்மார்ட் சேவைகள்',
      items: [
        { id: 'fertilizer', label: t.navFertilizer, icon: Beaker, color: 'text-emerald-400' },
        { id: 'marketplace', label: t.navMarketplace, icon: ShoppingCart, color: 'text-emerald-300' },
        { id: 'advisory', label: t.navAdvisory, icon: Bot, color: 'text-purple-400' },
        { id: 'showcase', label: language === 'en' ? '🎨 UI Showcase' : language === 'si' ? '🎨 නව මෙවලම් එකතුව' : '🎨 கூறுகள் வடிவமைப்பு', icon: Sparkles, color: 'text-pink-400' },
        { id: 'about', label: t.navAbout, icon: Info, color: 'text-gray-400' }
      ]
    }
  ];

  // Map tabs to panels
  const renderTabContent = () => {
    switch (currentTab) {
      case 'landing':
        return (
          <LandingPage 
            language={language} 
            setCurrentTab={setCurrentTab} 
            onOpenAuth={() => setIsAuthOpen(true)}
            user={user}
          />
        );
      case 'dashboard':
        if (!user) {
          return (
            <div className="max-w-md mx-auto text-center py-16 space-y-4">
              <span className="text-5xl">🔒</span>
              <h3 className="text-xl font-sans font-black text-gray-900">{t.restrictedTitle}</h3>
              <p className="text-sm text-gray-600">{t.restrictedSubtitle}</p>
              <button 
                onClick={() => setIsAuthOpen(true)}
                className="px-6 py-2.5 bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold rounded-xl text-sm shadow-md cursor-pointer"
              >
                {t.signInNow}
              </button>
            </div>
          );
        }
        return (
          <DashboardOverview 
            user={user} 
            crops={crops} 
            setCurrentTab={setCurrentTab} 
            language={language}
          />
        );
      case 'crops':
        return <CropMonitoring language={language} crops={crops} setCrops={setCrops} />;
      case 'weather':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-sans font-black text-gray-900 flex items-center gap-2">
                <CloudSun className="h-7 w-7 text-[#0288D1]" />
                <span>{t.weatherTitle}</span>
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                {t.weatherSubtitle}
              </p>
            </div>
            <WeatherWidget language={language} />
          </div>
        );
      case 'prices':
        return <MarketPricesView language={language} />;
      case 'schemes':
        return <GovSchemes language={language} />;
      case 'marketplace':
        return <Marketplace language={language} user={user} onOpenAuth={() => setIsAuthOpen(true)} />;
      case 'advisory':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-sans font-black text-gray-900 flex items-center gap-2">
                <Bot className="h-7 w-7 text-[#2E7D32]" />
                <span>{t.advisoryTitlePage}</span>
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                {t.advisorySubtitlePage}
              </p>
            </div>
            <AdvisoryChat language={language} />
          </div>
        );
      case 'fertilizer':
        return <FertilizerCalculator language={language} />;
      case 'growguide':
        return <GrowGuides language={language} />;
      case 'animal':
        return <AnimalHusbandry language={language} />;
      case 'security':
        return <PlantSecurity language={language} />;
      case 'about':
        return <AboutContact language={language} />;
      case 'showcase':
        return <ShowcaseView language={language} />;
      default:
        return <LandingPage language={language} setCurrentTab={setCurrentTab} onOpenAuth={() => setIsAuthOpen(true)} user={user} />;
    }
  };

  // Sidebar list items for Logged In view
  const sidebarItems = [
    { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard, color: 'text-emerald-600' },
    { id: 'crops', label: t.navCrops, icon: Sprout, color: 'text-emerald-600' },
    { id: 'growguide', label: t.navGrowGuide, icon: BookOpen, color: 'text-emerald-600' },
    { id: 'animal', label: t.navAnimal, icon: Sparkles, color: 'text-amber-600' },
    { id: 'security', label: t.navSecurity, icon: ShieldAlert, color: 'text-red-600' },
    { id: 'weather', label: t.navWeather, icon: CloudSun, color: 'text-blue-500' },
    { id: 'prices', label: t.navPrices, icon: TrendingUp, color: 'text-rose-500' },
    { id: 'schemes', label: t.navSchemes, icon: Landmark, color: 'text-amber-600' },
    { id: 'marketplace', label: t.navMarketplace, icon: ShoppingCart, color: 'text-emerald-700' },
    { id: 'fertilizer', label: t.navFertilizer, icon: Beaker, color: 'text-emerald-600' },
    { id: 'advisory', label: t.navAdvisory, icon: Bot, color: 'text-purple-600' },
    { id: 'showcase', label: language === 'en' ? '🎨 UI Redesign' : language === 'si' ? '🎨 නව මෙවලම්' : '🎨 கூறுகள்', icon: Sparkles, color: 'text-pink-600' },
    { id: 'about', label: t.navAbout, icon: Info, color: 'text-gray-500' },
  ];

  const handleAuthSuccess = (loggedUser: User) => {
    setUser(loggedUser);
    setCurrentTab('dashboard');
  };

  const tokens = getThemeTokens(theme);

  return (
    <div className="min-h-screen text-[#F1F5F9] font-sans flex flex-col justify-between transition-colors duration-500 relative overflow-x-hidden" id="app-wrapper">

      {/* High-Fidelity Aesthetic Layers: Soft Grain, Mesh Gradients, Organic Blur & Light Grid Backdrops */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
        {/* Soft Grain overlay texture using optimized SVG fractal noise */}
        <div 
          className="absolute inset-0 opacity-[0.016] mix-blend-overlay pointer-events-none"
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='softGrainFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23softGrainFilter)'/%3E%3C/svg%3E")` 
          }} 
        />
        
        {/* Animated organic mesh blur blob 1 (Primary thematic glow) */}
        <motion.div 
          className="absolute -top-[12%] -left-[12%] w-[60vw] h-[60vw] max-w-[650px] max-h-[650px] rounded-full filter blur-[110px] opacity-[0.14]"
          style={{ backgroundColor: 'var(--primary-color)' }}
          animate={{
            x: [0, 45, -20, 0],
            y: [0, -35, 45, 0],
            scale: [1, 1.15, 0.9, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Animated organic mesh blur blob 2 (Secondary accent glow) */}
        <motion.div 
          className="absolute -bottom-[15%] -right-[15%] w-[70vw] h-[70vw] max-w-[750px] max-h-[750px] rounded-full filter blur-[130px] opacity-[0.11]"
          style={{ backgroundColor: 'var(--accent-glow)' }}
          animate={{
            x: [0, -60, 30, 0],
            y: [0, 50, -40, 0],
            scale: [1, 0.9, 1.12, 1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Delicate radial spotlight centered behind page workspace */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[85vh] rounded-full filter blur-[160px] opacity-[0.06] bg-gradient-to-r from-white via-transparent to-transparent" />
      </div>

      <style>{`
        :root {
          --primary-color: ${tokens.primary};
          --primary-hover-color: ${tokens.primaryHover};
          --app-bg: ${tokens.appBg};
          --glow-1: ${
            theme === 'emerald' ? 'rgba(16, 185, 129, 0.12)' :
            theme === 'gold' ? 'rgba(249, 115, 22, 0.12)' :
            theme === 'clay' ? 'rgba(168, 162, 158, 0.12)' :
            theme === 'ocean' ? 'rgba(59, 130, 246, 0.12)' :
            theme === 'midnight' ? 'rgba(30, 58, 95, 0.12)' :
            'rgba(232, 93, 4, 0.12)'
          };
          --glow-2: ${
            theme === 'emerald' ? 'rgba(4, 120, 87, 0.1)' :
            theme === 'gold' ? 'rgba(194, 65, 12, 0.1)' :
            theme === 'clay' ? 'rgba(120, 113, 108, 0.1)' :
            theme === 'ocean' ? 'rgba(29, 78, 216, 0.1)' :
            theme === 'midnight' ? 'rgba(45, 90, 140, 0.1)' :
            'rgba(212, 77, 0, 0.1)'
          };
          --accent-glow: ${tokens.accentGlow};
        }

        /* codesplash.cssa.lk High-Tech Grid & Radial Ambient Glows Backdrop */
        #app-wrapper {
          background-color: var(--app-bg) !important;
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.012) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.012) 1px, transparent 1px),
            radial-gradient(circle at 15% 20%, var(--glow-1) 0%, transparent 60%),
            radial-gradient(circle at 85% 75%, var(--glow-2) 0%, transparent 60%) !important;
          background-size: 40px 40px, 40px 40px, 100% 100%, 100% 100% !important;
          background-attachment: fixed !important;
          color: #F1F5F9 !important;
          position: relative;
        }

        /* Clean up secondary wrappers */
        #landing-page-flow, #dashboard-sidebar-wrapper, #public-main-content {
          background: transparent !important;
        }

        /* Premium Obsidian Card Styling (Incredible contrast, sharp & crisp) */
        .bg-white, .bg-slate-50, .bg-gray-50, .bg-neutral-50, .bg-stone-50, .bg-[#FFFDF7], .bg-[#FFFDF7]/90 {
          background-color: #0c1122 !important; /* Elegant Obsidian color */
          backdrop-filter: blur(20px) !important;
          -webkit-backdrop-filter: blur(20px) !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
          color: #F1F5F9 !important;
          box-shadow: 0 12px 40px -10px rgba(0, 0, 0, 0.8), inset 0 1px 1px rgba(255, 255, 255, 0.05) !important;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        /* Subtle neon accent border on active interactive elements */
        .bg-white:hover, .bg-slate-50:hover {
          border-color: rgba(255, 255, 255, 0.15) !important;
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.9), 0 0 15px var(--accent-glow) !important;
        }

        /* Headings & Text Color Overrides for High-Contrast Premium Readability */
        h1, h2, h3, h4, h5, h6, 
        .text-gray-900, .text-slate-900, .text-neutral-900, .text-emerald-950, .text-emerald-900, .text-gray-800, .text-slate-800 {
          color: #FFFFFF !important;
          font-weight: 800 !important;
          letter-spacing: -0.025em !important;
        }

        p, .text-gray-600, .text-slate-600, .text-neutral-600, .text-gray-500, .text-slate-500, .text-slate-400 {
          color: #94A3B8 !important; /* pristine slate-400 for secondary text */
        }

        /* Highly Legible Semantic Highlight Banners (Preserved & Glowing) */
        .bg-emerald-50, .bg-emerald-50\/70, .bg-emerald-50\/50, .bg-emerald-50\/40, .bg-emerald-100 {
          background-color: rgba(16, 185, 129, 0.06) !important;
          border: 1px solid rgba(16, 185, 129, 0.2) !important;
          color: #34D399 !important;
        }
        .bg-amber-50, .bg-amber-50\/70, .bg-amber-100 {
          background-color: rgba(245, 158, 11, 0.06) !important;
          border: 1px solid rgba(245, 158, 11, 0.2) !important;
          color: #FBBF24 !important;
        }
        .bg-rose-50, .bg-rose-50\/70, .bg-rose-100 {
          background-color: rgba(244, 63, 94, 0.06) !important;
          border: 1px solid rgba(244, 63, 94, 0.2) !important;
          color: #FB7185 !important;
        }
        .bg-sky-50, .bg-sky-50\/70, .bg-sky-100 {
          background-color: rgba(56, 189, 248, 0.06) !important;
          border: 1px solid rgba(56, 189, 248, 0.2) !important;
          color: #38BDF8 !important;
        }

        /* Buttons turned into futuristic cyber elements with glows */
        button.bg-emerald-600, button.bg-emerald-500, button.bg-\[\#1B5E20\], .bg-\[\#1B5E20\], .bg-[#1B5E20], .bg-[#2E7D32], .bg-\[\#2E7D32\] {
          background: linear-gradient(135deg, var(--primary-color), var(--primary-hover-color)) !important;
          border: 1px solid rgba(255, 255, 255, 0.15) !important;
          color: #FFFFFF !important;
          box-shadow: 0 4px 20px var(--accent-glow) !important;
          text-transform: uppercase !important;
          font-weight: 800 !important;
          letter-spacing: 0.05em !important;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        button.bg-emerald-600:hover, button.bg-emerald-500:hover, button.bg-\[\#1B5E20\]:hover, .bg-\[\#1B5E20\]:hover, .bg-[#1B5E20]:hover, .bg-[#2E7D32]:hover, .bg-\[\#2E7D32\]:hover {
          box-shadow: 0 0 25px var(--primary-color) !important;
          transform: translateY(-1.5px) !important;
        }

        /* Inputs, Select panels, and Form blocks */
        input, select, textarea {
          background-color: rgba(255, 255, 255, 0.03) !important;
          backdrop-filter: blur(8px) !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
          color: #FFFFFF !important;
          border-radius: 0.75rem !important;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        input:focus, select:focus, textarea:focus {
          border-color: var(--primary-color) !important;
          outline: none !important;
          box-shadow: 0 0 15px var(--accent-glow) !important;
          background-color: rgba(255, 255, 255, 0.06) !important;
        }

        /* Custom options inside selects to prevent white flash */
        option {
          background-color: #0E0F14 !important;
          color: #FFFFFF !important;
        }

        /* Table modern aesthetics */
        table {
          background-color: transparent !important;
        }
        th {
          background-color: rgba(255, 255, 255, 0.04) !important;
          color: #FFFFFF !important;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
          text-transform: uppercase !important;
          font-weight: 700 !important;
          font-size: 11px !important;
          letter-spacing: 0.05em !important;
        }
        td {
          border-bottom: 1px solid rgba(255, 255, 255, 0.04) !important;
          color: #94A3B8 !important;
        }
        tr:hover td {
          background-color: rgba(255, 255, 255, 0.01) !important;
          color: #FFFFFF !important;
        }

        /* Clean scrollbars */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.15);
        }
      `}</style>

      <Navbar 
        language={language}
        setLanguage={setLanguage}
        user={user}
        setUser={setUser}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onOpenAuth={() => setIsAuthOpen(true)}
        theme={theme}
        setTheme={setTheme}
      />

      <main className="flex-grow pb-24 lg:pb-0">
        
        {user && currentTab !== 'landing' ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="dashboard-sidebar-wrapper">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <div className="hidden lg:block lg:col-span-3 bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-white/10 shadow-2xl space-y-4 shrink-0" id="dashboard-sidebar">
                
                {user.role === 'Officer' && (
                  <div className="bg-amber-950/20 p-3 rounded-2xl border border-amber-500/20 text-xs text-amber-200 font-semibold mb-3">
                    <p className="flex items-center gap-1 text-[#F59E0B]">
                      <ShieldCheck className="h-4 w-4" /> Officer Notice:
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed font-medium">
                      You have 4 pending field audits & 2 subsidy clearances in your district center.
                    </p>
                  </div>
                )}

                {user.role === 'Admin' && (
                  <div className="bg-sky-950/20 p-3 rounded-2xl border border-sky-500/20 text-xs text-sky-200 font-semibold mb-3">
                    <p className="flex items-center gap-1 text-sky-400">
                      ⚙️ Admin Telemetry:
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed font-medium">
                      District databases synchronized. 100% gateway cluster connectivity active.
                    </p>
                  </div>
                )}

                <div className="space-y-3" id="desktop-collapsible-sidebar">
                  <p className="text-[10px] uppercase font-bold text-white/40 tracking-wider px-3 mb-1">Smart OS Navigation</p>
                  
                  {sidebarCategories.map((cat) => {
                    const isCollapsed = collapsedCategories[cat.id];
                    return (
                      <div key={cat.id} className="border border-white/5 bg-white/[0.01] rounded-2xl overflow-hidden shadow-sm">
                        <button
                          onClick={() => toggleCategory(cat.id)}
                          aria-expanded={!isCollapsed}
                          aria-label={`Toggle category: ${cat.title}`}
                          className="w-full flex items-center justify-between p-3 px-4 hover:bg-white/5 active:bg-white/10 text-left transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl"
                        >
                          <span className="text-[10px] font-black uppercase tracking-wider text-white/50">{cat.title}</span>
                          <motion.div
                            animate={{ rotate: isCollapsed ? 0 : 180 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronDown className="h-3.5 w-3.5 text-white/40" />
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
                              <div className="p-2 pt-0 space-y-1 bg-black/10" role="menu" aria-label={cat.title}>
                                {cat.items.map((item) => {
                                  const Icon = item.icon;
                                  const isActive = currentTab === item.id;
                                  return (
                                    <button
                                      key={item.id}
                                      id={`sidebar-link-${item.id}`}
                                      onClick={() => setCurrentTab(item.id)}
                                      aria-current={isActive ? 'page' : undefined}
                                      aria-label={item.label}
                                      className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all border outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19] ${
                                        isActive
                                          ? 'bg-[#FFFDF7] text-gray-950 border-white/20 shadow-md font-black hover:bg-white'
                                          : 'text-white/60 hover:text-white hover:bg-white/5 border-transparent'
                                      }`}
                                    >
                                      <Icon className={`h-4.5 w-4.5 shrink-0 ${isActive ? 'text-gray-950' : item.color}`} />
                                      <span className="truncate">{item.label}</span>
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

                <div className="pt-4 border-t border-white/10">
                  <button
                    onClick={() => {
                      setUser(null);
                      setCurrentTab('landing');
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-rose-400 hover:bg-rose-950/30 hover:text-rose-200 border border-transparent hover:border-rose-900/20 transition-all cursor-pointer"
                  >
                    <LogOut className="h-4.5 w-4.5 shrink-0" />
                    <span>{t.logout}</span>
                  </button>
                </div>

              </div>

              <div className="lg:col-span-9 bg-transparent space-y-6 w-full overflow-hidden" id="dashboard-content-area">
                
                <div className="lg:hidden space-y-3">
                  {user.role === 'Officer' && (
                    <div className="bg-amber-950/20 p-3 rounded-2xl border border-amber-500/20 text-xs text-amber-200 font-semibold">
                      <p className="flex items-center gap-1 text-[#F59E0B]">
                        <ShieldCheck className="h-4 w-4" /> Officer Notice:
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed font-medium">
                        You have 4 pending field audits & 2 subsidy clearances in your district center.
                      </p>
                    </div>
                  )}

                  {user.role === 'Admin' && (
                    <div className="bg-sky-950/20 p-3 rounded-2xl border border-sky-500/20 text-xs text-sky-200 font-semibold">
                      <p className="flex items-center gap-1 text-sky-400">
                        ⚙️ Admin Telemetry:
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed font-medium">
                        District databases synchronized. 100% gateway cluster connectivity active.
                      </p>
                    </div>
                  )}
                </div>

                <div className="lg:hidden w-full bg-white/5 backdrop-blur-md rounded-3xl p-4 border border-white/10 shadow-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-white/40">Smart OS Menu</span>
                    <span className="text-[10px] text-white/50 font-semibold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Swipe to view all
                    </span>
                  </div>
                  
                  <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                    {sidebarItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = currentTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setCurrentTab(item.id)}
                          className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all border ${
                            isActive
                              ? 'bg-white/10 text-white border-white/20 shadow-inner'
                              : 'bg-white/5 text-white/75 border-transparent hover:bg-white/10'
                          }`}
                        >
                          <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : item.color}`} />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {renderTabContent()}
              </div>

            </div>
          </div>
        ) : (
          /* Public Centered Layout (Landing, Prices public page, Marketplace public page, etc.) */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="public-main-content">
            {renderTabContent()}
          </div>
        )}

      </main>

      <Footer 
        language={language}
        setLanguage={setLanguage}
        setCurrentTab={setCurrentTab}
        theme={theme}
      />

      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={handleAuthSuccess}
        language={language}
      />

    </div>
  );
}
