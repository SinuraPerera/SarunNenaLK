import React, { useState, useEffect } from 'react';
import { 
  AnimatePresence, 
  motion 
} from 'motion/react';
import { 
  Sprout, 
  CloudSun, 
  ShieldAlert, 
  TrendingUp, 
  Landmark, 
  ArrowRight, 
  Sparkles, 
  Bot, 
  Calendar, 
  Activity, 
  BookOpen, 
  Compass, 
  ShieldCheck, 
  Globe,
  Users,
  Map,
  Database,
  ArrowUpRight,
  TrendingDown,
  Droplet,
  CloudLightning,
  Sun,
  Shield,
  Clock
} from 'lucide-react';
import { Language } from './types';
import { translations as mockTranslations } from './mockData';
import { translations as appTranslations } from './translations';

const landingLogo = new URL('./logo.png', import.meta.url).href;

interface LandingPageProps {
  language: Language;
  setCurrentTab: (tab: string) => void;
  onOpenAuth: () => void;
  user: any;
}

export default function LandingPage({ language, setCurrentTab, onOpenAuth, user }: LandingPageProps) {
  const t = {
    ...mockTranslations[language],
    ...appTranslations[language]
  };
  const lm = t.landingMetaphors || {
    booting: "Reading your soil...",
    skip: "Skip",
    sow: "Sow",
    grow: "Grow",
    protect: "Protect",
    harvest: "Harvest",
    prosper: "Prosper",
    sowSubtitle: "Match the ideal crop to your micro-climate & soil types",
    growSubtitle: "Leverage real-time meteorological insight & organic carbon planning",
    protectSubtitle: "Detect and cure crop anomalies before they impact your yield",
    harvestSubtitle: "Optimize your macronutrient budget and track daily economic indices",
    prosperSubtitle: "Access regional subsidies and premium expert-guided advisory",
    sowFeatures: "Crops Calendar & Guides",
    growFeatures: "Dynamic Agronomic Weather & Soil Clinic",
    protectFeatures: "Pathology Diagnostics Scanner",
    harvestFeatures: "Market Prices Index & Split Fertilizer Calculator",
    prosperFeatures: "Subsidy Portals & Agri-Advisor AI Chat",
    ctaExplore: "Launch Workspace Dashboard",
    ctaWatch: "Consult Agri-Advisor AI",
    ctaAction: "Open Feature Portal"
  };

  // 1. Boot / Intro Animation State
  const [isBooting, setIsBooting] = useState(() => {
    try {
      const hasBooted = sessionStorage.getItem('sarunena_boot_done');
      return !hasBooted;
    } catch {
      return true;
    }
  });
  const [bootProgress, setBootProgress] = useState(0);

  useEffect(() => {
    if (!isBooting) return;

    const duration = 1200; // ms
    const intervalTime = 25; // ms
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setBootProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          try {
            sessionStorage.setItem('sarunena_boot_done', 'true');
          } catch (e) {}
          setTimeout(() => setIsBooting(false), 200);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isBooting]);

  const handleSkipBoot = () => {
    try {
      sessionStorage.setItem('sarunena_boot_done', 'true');
    } catch (e) {}
    setIsBooting(false);
  };

  // 2. Statistics Counter State
  const [farmersCount, setFarmersCount] = useState(0);
  const [districtsCount, setDistrictsCount] = useState(0);
  const [schemesCount, setSchemesCount] = useState(0);

  useEffect(() => {
    if (isBooting) return;

    let extraFarmers = 0;
    try {
      extraFarmers = parseInt(localStorage.getItem('sarunena_registered_count') || '0', 10);
    } catch (e) {}

    const duration = 1500;
    const steps = 30;
    const intervalTime = duration / steps;
    let step = 0;

    const targetFarmers = 14256 + extraFarmers;
    const targetDistricts = 25;
    const targetSchemes = 1208;

    const timer = setInterval(() => {
      step++;
      setFarmersCount(Math.min(Math.round((targetFarmers / steps) * step), targetFarmers));
      setDistrictsCount(Math.min(Math.round((targetDistricts / steps) * step), targetDistricts));
      setSchemesCount(Math.min(Math.round((targetSchemes / steps) * step), targetSchemes));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isBooting]);

  // Scroll logic for sticky navbar highlights
  const [activeAnchor, setActiveAnchor] = useState<string>('sow');
  const sections = ['sow', 'grow', 'protect', 'harvest', 'prosper'];

  useEffect(() => {
    if (isBooting) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 250;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveAnchor(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isBooting]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = el.offsetTop - 140;
      window.scrollTo({
        top: offset,
        behavior: 'smooth'
      });
    }
  };

  const heroFeatures = [
    { label: language === 'si' ? 'කාලගුණය' : language === 'ta' ? 'வானிலை' : 'Weather', icon: CloudSun, className: 'hero-feature-weather', color: 'text-sky-300', glow: 'border-sky-400/25 bg-sky-400/10' },
    { label: language === 'si' ? 'බෝග සෞඛ්‍යය' : language === 'ta' ? 'பயிர் நலம்' : 'Crop health', icon: Sprout, className: 'hero-feature-crops', color: 'text-emerald-300', glow: 'border-emerald-400/25 bg-emerald-400/10' },
    { label: language === 'si' ? 'වෙළඳපොළ මිල' : language === 'ta' ? 'சந்தை விலை' : 'Market prices', icon: TrendingUp, className: 'hero-feature-market', color: 'text-amber-300', glow: 'border-amber-400/25 bg-amber-400/10' },
    { label: language === 'si' ? 'AI උපදෙස්' : language === 'ta' ? 'AI ஆலோசனை' : 'AI advice', icon: Bot, className: 'hero-feature-advisor', color: 'text-violet-300', glow: 'border-violet-400/25 bg-violet-400/10' },
  ];

  return (
    <div className="relative min-h-screen text-slate-100" id="landing-page-flow" style={{ background: 'transparent' }}>
      {/* 0. Boot / Intro Animation Overlay */}
      <AnimatePresence>
        {isBooting && (
          <motion.div 
            key="boot-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050914] px-6 text-center select-none"
          >
            <div className="max-w-md w-full space-y-8">
              {/* Animated Glowing Emblem */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="mx-auto flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-tr from-[#10B981] via-[#F59E0B] to-[#3B82F6] p-0.5 shadow-2xl shadow-emerald-500/10"
              >
                <div className="flex h-full w-full items-center justify-center rounded-[26px] bg-[#0c1122]">
                  <Sprout className="h-11 w-11 text-emerald-400 animate-pulse" />
                </div>
              </motion.div>

              {/* Sri Lankan Agricultural Context */}
              <div className="space-y-3">
                <h2 className="text-2xl font-black text-white tracking-tight">
                  {lm.booting}
                </h2>
                <div className="flex items-center justify-center space-x-2 text-xs text-emerald-400 font-mono tracking-widest uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>SarunenaLK Smart OS • ශ්‍රී ලංකා</span>
                </div>
              </div>

              {/* Progress Container */}
              <div className="space-y-3">
                <div className="relative h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <motion.div 
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-400 via-amber-400 to-sky-400 rounded-full"
                    style={{ width: `${bootProgress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>{Math.round(bootProgress)}%</span>
                  <span>CALIBRATING SMART AGRI-SENSORS</span>
                </div>
              </div>

              {/* Skip Intro Bypass CTA */}
              <button
                onClick={handleSkipBoot}
                className="px-6 py-2.5 text-xs font-bold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-full transition-all duration-200 cursor-pointer shadow-inner"
              >
                {lm.skip}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Page Layout */}
      {!isBooting && (
        <div className="relative overflow-hidden">
          
          {/* Subtle Ambient Background Mesh & Glows */}
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none select-none"></div>
          <div className="absolute top-[300px] right-10 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none select-none"></div>
          <div className="absolute top-[800px] left-10 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-[160px] pointer-events-none select-none"></div>

          {/* 1. Hero Section */}
          <section className="relative pt-10 pb-20 px-4 sm:px-6 lg:px-8 border-b border-white/5">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left content block */}
              <div className="lg:col-span-7 space-y-8 text-left" id="hero-left-text">
                
                {/* Premium Glowing Badge */}
                <div className="inline-flex items-center space-x-2 bg-[#10B981]/10 px-3.5 py-1.5 rounded-full border border-[#10B981]/20">
                  <Sparkles className="h-4 w-4 text-[#10B981] animate-pulse" />
                  <span className="text-[10px] font-black tracking-wider uppercase text-emerald-400 font-mono">
                    SarunenaLK • {language === 'en' ? 'Smart OS v2.0' : language === 'si' ? 'ස්මාර්ට් පද්ධතිය 2.0' : 'ஸ்மார்ட் தளம் 2.0'}
                  </span>
                </div>

                {/* Hero Title */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white font-sans">
                  {t.heroHeadline.split('with').map((part, index) => (
                    <span key={index} className={index === 1 ? "block bg-gradient-to-r from-emerald-400 via-amber-400 to-amber-500 bg-clip-text text-transparent mt-1" : ""}>
                      {index === 0 ? part : `with ${part}`}
                    </span>
                  ))}
                </h1>

                {/* Tagline Paragraph (Optimized width 55-65 chars) */}
                <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">
                  {t.heroTagline}
                </p>

                {/* CTA Buttons Block */}
                <div className="flex flex-col sm:flex-row gap-4 pt-3">
                  <button
                    id="hero-get-started-btn"
                    onClick={() => user ? setCurrentTab('dashboard') : onOpenAuth()}
                    className="group relative px-8 py-4 bg-gradient-to-r from-[#10B981] to-[#047857] text-white font-extrabold rounded-2xl shadow-xl shadow-emerald-950/40 hover:shadow-emerald-500/20 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer border border-white/20"
                  >
                    <span>{lm.ctaExplore}</span>
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </button>

                  <button
                    id="hero-ai-btn"
                    onClick={() => setCurrentTab('advisory')}
                    className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold rounded-2xl shadow-md backdrop-blur-md hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer"
                  >
                    <Bot className="h-5 w-5 text-emerald-400 animate-bounce" />
                    <span>{lm.ctaWatch}</span>
                  </button>
                </div>

                {/* Support Desk Indicator Grid */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[#0c1122]/60 border border-white/5 rounded-2xl p-4 text-xs text-slate-400 shadow-xl backdrop-blur max-w-xl">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold font-mono">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>SUPPORT DESK LIVE:</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <a href="mailto:sinuradperera@gmail.com,bandaradulnith@gmail.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
                      ✉️ <strong className="text-white">sinuradperera@gmail.com/bandaradulnith@gmail.com</strong>
                    </a>
                  </div>
                </div>
              </div>

              {/* Animated platform emblem with flowing feature signals */}
              <div className="lg:col-span-5 flex justify-center" id="hero-animated-illustration">
                <div className="hero-orbit-stage relative flex w-full max-w-lg items-center justify-center" role="img" aria-label="SarunenaLK logo surrounded by weather, crop, market, and AI advisory symbols">
                  <div className="hero-orbit-glow" aria-hidden="true" />
                  <div className="hero-orbit-ring hero-orbit-ring-outer" aria-hidden="true" />
                  <div className="hero-orbit-ring hero-orbit-ring-inner" aria-hidden="true" />
                  <svg className="hero-orbit-lines absolute inset-0 h-full w-full" viewBox="0 0 480 480" fill="none" aria-hidden="true">
                    <path d="M92 174C123 76 252 42 356 103C438 151 428 284 357 351C284 421 151 405 91 325C56 279 59 226 92 174Z" stroke="url(#orbit-gradient)" strokeWidth="1.5" strokeDasharray="3 9" />
                    <path d="M133 120C216 63 332 99 366 181C402 269 334 359 247 370C168 380 99 323 102 244" stroke="url(#orbit-gradient-soft)" strokeWidth="1" strokeDasharray="2 8" />
                    <defs>
                      <linearGradient id="orbit-gradient" x1="75" y1="110" x2="397" y2="376" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#34D399" stopOpacity=".15" />
                        <stop offset=".5" stopColor="#FBBF24" stopOpacity=".65" />
                        <stop offset="1" stopColor="#38BDF8" stopOpacity=".12" />
                      </linearGradient>
                      <linearGradient id="orbit-gradient-soft" x1="112" y1="113" x2="367" y2="365" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#38BDF8" stopOpacity=".1" />
                        <stop offset=".5" stopColor="#34D399" stopOpacity=".5" />
                        <stop offset="1" stopColor="#A78BFA" stopOpacity=".1" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="hero-logo-halo" aria-hidden="true" />
                  <img
                    src={landingLogo}
                    alt="SarunenaLK farmer and harvest logo"
                    className="hero-logo-image relative z-10 h-48 w-48 object-contain sm:h-60 sm:w-60 lg:h-64 lg:w-64"
                    fetchPriority="high"
                  />

                  {heroFeatures.map(({ label, icon: Icon, className, color, glow }) => (
                    <div key={label} className={`hero-feature ${className}`} aria-hidden="true">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border backdrop-blur-md shadow-lg ${glow} ${color}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="hero-feature-label">{label}</span>
                    </div>
                  ))}

                  <span className="hero-orbit-particle hero-orbit-particle-one" aria-hidden="true" />
                  <span className="hero-orbit-particle hero-orbit-particle-two" aria-hidden="true" />
                  <span className="hero-orbit-particle hero-orbit-particle-three" aria-hidden="true" />
                </div>
              </div>

            </div>
          </section>

          {/* 2. Slim Sticky Horizontal Navigation Bar styled as Floating Pill */}
          <div className="sticky top-24 z-30 max-w-4xl mx-auto px-4 sm:px-6">
            <nav className="bg-[#0c1122]/80 backdrop-blur-lg border border-white/10 rounded-full shadow-2xl p-2.5 transition-all duration-300">
              <div className="flex space-x-1 overflow-x-auto scrollbar-hide py-0.5 justify-between items-center min-w-[500px]">
                {sections.map((sec) => {
                  const isActive = activeAnchor === sec;
                  return (
                    <button
                      key={sec}
                      onClick={() => scrollToSection(sec)}
                      className={`flex-1 py-2 px-3.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-1.5 cursor-pointer border ${
                        isActive 
                          ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 border-white/10 text-white shadow-lg shadow-emerald-500/10' 
                          : 'bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full transition-transform duration-300 ${isActive ? 'bg-white scale-125' : 'bg-slate-500'}`} />
                      <span>{lm[sec]}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </div>

          {/* 3. The 5 Metaphor Sections (Sow, Grow, Protect, Harvest, Prosper) */}
          <div className="space-y-20 py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
            
            {/* STAGE 1: SOW (Emerald Theme) */}
            <motion.section 
              id="sow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="bg-[#0c1122]/85 rounded-[32px] border border-white/5 p-6 sm:p-10 shadow-2xl hover:border-[#10B981]/20 shadow-emerald-500/5 hover:shadow-[#10B981]/10 transition-all duration-300 relative overflow-hidden"
            >
              {/* Giant floating metadata number in top corner */}
              <div className="absolute -top-4 -right-4 text-[#10B981]/5 pointer-events-none select-none text-[180px] font-black leading-none font-mono">01</div>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/10 text-emerald-400 border border-[#10B981]/20">
                    <Sprout className="h-4 w-4" />
                    <span className="text-[10px] font-black uppercase tracking-wider font-mono">{lm.sow} • {language === 'en' ? 'Phase 01' : language === 'si' ? 'අදියර 01' : 'கட்டம் 01'}</span>
                  </div>
                  
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                    {lm.sowSubtitle}
                  </h2>
                  
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {language === 'en' 
                      ? "Every successful harvest begins with intelligent calibration. SarunenaLK allows you to map your district soil types and match crop varieties that are scientifically proven to flourish in your regional micro-climate."
                      : language === 'si'
                      ? "සෑම සාර්ථක අස්වැන්නකම පදනම බුද්ධිමත් තෝරාගැනීමයි. ඔබේ වගා දිස්ත්‍රික්කයට සහ පසෙහි පෝෂක මට්ටමට ගැළපෙන, ඉහළම ප්‍රතිලාභ ලබා දෙන බෝග වර්ග විද්‍යාත්මක දත්ත ඔස්සේ තෝරා ගැනීමට සරුනැණ සහාය වේ."
                      : "ஒவ்வொரு வெற்றிகரமான அறுவடையும் புத்திசாலித்தனமான தேர்வோடு தொடங்குகிறது. உங்கள் மாவட்ட மண் வகைகள் மற்றும் பிராந்திய நுண் காலநிலையில் சிறப்பாக வளரக்கூடிய பயிர் வகைகளைத் தேர்வு செய்ய சறுனேன உதவுகிறது."
                    }
                  </p>

                  {/* Visual Features Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 hover:bg-white/[0.04] transition-colors">
                      <h4 className="text-xs font-black text-emerald-400 uppercase tracking-wide font-sans">{t.tabs.advisor}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{lm.sowFeatures}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 hover:bg-white/[0.04] transition-colors">
                      <h4 className="text-xs font-black text-emerald-400 uppercase tracking-wide font-sans">{t.tabs.calendar}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{t.step2Desc}</p>
                    </div>
                  </div>

                  {/* Buttons Grid */}
                  <div className="flex flex-wrap gap-4 pt-2">
                    <button 
                      onClick={() => setCurrentTab('advisor')}
                      className="px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-extrabold text-xs rounded-xl shadow-lg transition-all duration-200 cursor-pointer flex items-center space-x-1.5"
                    >
                      <span>{lm.ctaAction}: {t.tabs.advisor}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => setCurrentTab('growguide')}
                      className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-extrabold text-xs rounded-xl transition-all duration-200 cursor-pointer flex items-center space-x-1.5"
                    >
                      <BookOpen className="h-4 w-4 text-emerald-400" />
                      <span>{t.navGrowGuide || 'Grow Guides'}</span>
                    </button>
                  </div>
                </div>

                {/* Right Interactive Telemetry Box */}
                <div className="lg:col-span-5 bg-gradient-to-br from-white/[0.02] to-white/[0.05] rounded-3xl p-6 border border-white/10 space-y-6 flex flex-col justify-center">
                  <div className="flex items-center space-x-3 text-emerald-400">
                    <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
                      <Compass className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-wider font-mono">{language === 'en' ? 'Live Telemetry Guidance' : 'තත්කාලීන උපදෙස්'}</span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 flex items-start space-x-3 hover:bg-white/[0.04] transition-colors">
                      <div className="text-lg mt-0.5">🌾</div>
                      <div>
                        <h4 className="text-xs font-black text-white">{language === 'en' ? 'Paddy BG-352 Variant' : 'BG-352 වී බෝගය'}</h4>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{language === 'en' ? 'Highly compatible for Dry zone clay-loam soils.' : 'වියළි කලාපයේ මැටි ලෝම පසට වඩාත් ගැළපේ.'}</p>
                      </div>
                    </div>
                    
                    <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 flex items-start space-x-3 hover:bg-white/[0.04] transition-colors">
                      <div className="text-lg mt-0.5">🌱</div>
                      <div>
                        <h4 className="text-xs font-black text-white">{language === 'en' ? 'Silt Soil Adaptation' : 'පස් අනුවර්තනය'}</h4>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{language === 'en' ? 'pH target: 6.2 - 6.8 with 2.5% organic matter content.' : 'pH ඉලක්කය: 6.2 - 6.8 සමඟ 2.5% කාබනික පෝෂණය.'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* STAGE 2: GROW (Ocean Theme) */}
            <motion.section 
              id="grow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="bg-[#0c1122]/85 rounded-[32px] border border-white/5 p-6 sm:p-10 shadow-2xl hover:border-sky-500/20 shadow-sky-500/5 hover:shadow-sky-[#10B981]/10 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute -top-4 -right-4 text-sky-500/5 pointer-events-none select-none text-[180px] font-black leading-none font-mono">02</div>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <CloudSun className="h-4 w-4" />
                    <span className="text-[10px] font-black uppercase tracking-wider font-mono">{lm.grow} • {language === 'en' ? 'Phase 02' : language === 'si' ? 'අදියර 02' : 'கட்டம் 02'}</span>
                  </div>
                  
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                    {lm.growSubtitle}
                  </h2>
                  
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {language === 'en' 
                      ? "Nurturing the crop requires constant synchronization with seasonal variables. Access localized weather warnings mapped for key Sri Lankan agronomic zones to schedule irrigation and optimize compost cycles dynamically."
                      : language === 'si'
                      ? "බෝගයන් වර්ධනය කිරීමේදී සෘතුමය වෙනස්වීම් සමඟ නිරන්තරයෙන් සමපාත විය යුතුය. ශ්‍රී ලංකාවේ ප්‍රධාන වගා කලාප සඳහා සකස් කළ දේශීය කාලගුණ අනතුරු ඇඟවීම් සහ පස් සංරක්ෂණ උපදෙස් මෙහිදී ලබාගත හැක."
                      : "பயிர்களை வளர்ப்பதற்கு பருவகால மாற்றங்களுடன் தொடர்ந்து ஒத்திசைக்க வேண்டும். நீர்ப்பாசன அட்டவணையைத் திட்டமிடவும் உரமிடலை மேம்படுத்தவும் இலங்கையின் முக்கிய விவசாய வானிலை எச்சரிக்கைகளைப் பெறுங்கள்."
                    }
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 hover:bg-white/[0.04] transition-colors">
                      <h4 className="text-xs font-black text-sky-400 uppercase tracking-wide font-sans">{t.tabs.weather}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{lm.growFeatures}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 hover:bg-white/[0.04] transition-colors">
                      <h4 className="text-xs font-black text-sky-400 uppercase tracking-wide font-sans">{t.tabs.soil || 'Smart Soil Clinic'}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{language === 'en' ? 'Active sensor alert feeds' : 'ක්‍රියාකාරී සංවේදක අනතුරු ඇඟවීම්'}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-2">
                    <button 
                      onClick={() => setCurrentTab('weather')}
                      className="px-6 py-3.5 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-white font-extrabold text-xs rounded-xl shadow-lg transition-all duration-200 cursor-pointer flex items-center space-x-1.5"
                    >
                      <span>{lm.ctaAction}: {t.tabs.weather}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => setCurrentTab('soil')}
                      className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-extrabold text-xs rounded-xl transition-all duration-200 cursor-pointer flex items-center space-x-1.5"
                    >
                      <Activity className="h-4 w-4 text-sky-400" />
                      <span>{t.tabs.soil || 'Smart Soil Clinic'}</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-gradient-to-br from-white/[0.02] to-white/[0.05] rounded-3xl p-6 border border-white/10 space-y-6 flex flex-col justify-center">
                  <div className="flex items-center space-x-3 text-sky-400">
                    <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
                      <CloudSun className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-wider font-mono">{language === 'en' ? 'Meteorology Metrics' : 'කාලගුණ දර්ශක'}</span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 flex items-center justify-between hover:bg-white/[0.04] transition-colors">
                      <span className="text-xs font-medium text-slate-400">{language === 'en' ? 'Rainfall Probability' : 'වර්ෂාපතන සම්භාවිතාව'}</span>
                      <span className="text-xs font-black text-sky-400 font-mono">84% (High Inter-monsoon)</span>
                    </div>
                    <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 flex items-center justify-between hover:bg-white/[0.04] transition-colors">
                      <span className="text-xs font-medium text-slate-400">{language === 'en' ? 'Evapotranspiration Rate' : 'වාෂ්පීකරණ වේගය'}</span>
                      <span className="text-xs font-black text-sky-400 font-mono">3.4 mm/day</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* STAGE 3: PROTECT (Clay Theme) */}
            <motion.section 
              id="protect"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="bg-[#0c1122]/85 rounded-[32px] border border-white/5 p-6 sm:p-10 shadow-2xl hover:border-amber-500/20 shadow-amber-500/5 hover:shadow-[#10B981]/10 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute -top-4 -right-4 text-amber-500/5 pointer-events-none select-none text-[180px] font-black leading-none font-mono">03</div>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <ShieldAlert className="h-4 w-4" />
                    <span className="text-[10px] font-black uppercase tracking-wider font-mono">{lm.protect} • {language === 'en' ? 'Phase 03' : language === 'si' ? 'අදියර 03' : 'கட்டம் 03'}</span>
                  </div>
                  
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                    {lm.protectSubtitle}
                  </h2>
                  
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {language === 'en' 
                      ? "Defense is as vital as cultivation. Sarunena's real-time pathology camera allows you to snapshot symptoms and diagnose plant anomalies, thrips, and mineral deficiencies, receiving instant biological and organic prescriptions."
                      : language === 'si'
                      ? "වගා කිරීම සේම ආරක්ෂා කිරීමද අත්‍යවශ්‍ය වේ. සරුනැණ සජීවී බෝග රෝග විනිශ්චය කැමරාව මඟින් වගාවේ රෝග සහ පෝෂණ ඌනතා හඳුනාගෙන ඒවාට කාබනික හා විද්‍යාත්මක ප්‍රතිකාර වට්ටෝරු සපයයි."
                      : "சாகுபடி செய்வதைப் போலவே பாதுகாப்பதும் இன்றியமையாதது. சருனேனாவின் நிகழ்நேர நோய் கண்டறிதல் கருவி மூலம் பயிர் அறிகுறிகளைப் படம் பிடித்து நோய் மற்றும் ஊட்டச்சத்து குறைபாடுகளுக்கான தீர்வுகளைப் பெறுங்கள்."
                    }
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 hover:bg-white/[0.04] transition-colors">
                      <h4 className="text-xs font-black text-amber-400 uppercase tracking-wide font-sans">{t.tabs.clinic}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{lm.protectFeatures}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 hover:bg-white/[0.04] transition-colors">
                      <h4 className="text-xs font-black text-amber-400 uppercase tracking-wide font-sans">{t.navSecurity || 'Crop Security'}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{t.navSecurity}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-2">
                    <button 
                      onClick={() => setCurrentTab('security')}
                      className="px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-zinc-950 font-extrabold text-xs rounded-xl shadow-lg transition-all duration-200 cursor-pointer flex items-center space-x-1.5"
                    >
                      <span>{lm.ctaAction}: {t.tabs.clinic}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => setCurrentTab('advisory')}
                      className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-extrabold text-xs rounded-xl transition-all duration-200 cursor-pointer flex items-center space-x-1.5"
                    >
                      <Bot className="h-4 w-4 text-amber-400" />
                      <span>{language === 'en' ? 'Consult Agri-Advisor' : 'කෘෂි උපදේශක'}</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-gradient-to-br from-white/[0.02] to-white/[0.05] rounded-3xl p-6 border border-white/10 space-y-6 flex flex-col justify-center">
                  <div className="flex items-center space-x-3 text-amber-400">
                    <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-wider font-mono">{language === 'en' ? 'Diagnostics Shield' : 'රෝග විනිශ්චය කේඩය'}</span>
                  </div>

                  <div className="space-y-3.5">
                    <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 hover:bg-white/[0.04] transition-colors">
                      <div className="flex justify-between items-center text-xs font-bold text-white mb-2 font-sans">
                        <span>{language === 'en' ? 'Blast Disease Match' : 'කොළ පාළුව රෝගය'}</span>
                        <span className="text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/20 font-mono text-[10px]">92% Match</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {language === 'en' ? 'Requires botanical compost and copper-based foliar spray spray.' : 'කාබනික පොහොර භාවිතය සහ තඹ අඩංගු පත්‍ර ඉසින යෙදීම අවශ්‍ය වේ.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* STAGE 4: HARVEST (Gold / Orange Theme) */}
            <motion.section 
              id="harvest"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="bg-[#0c1122]/85 rounded-[32px] border border-white/5 p-6 sm:p-10 shadow-2xl hover:border-orange-500/20 shadow-orange-500/5 hover:shadow-[#10B981]/10 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute -top-4 -right-4 text-orange-500/5 pointer-events-none select-none text-[180px] font-black leading-none font-mono">04</div>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-[10px] font-black uppercase tracking-wider font-mono">{lm.harvest} • {language === 'en' ? 'Phase 04' : language === 'si' ? 'අදියර 04' : 'கட்டம் 04'}</span>
                  </div>
                  
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                    {lm.harvestSubtitle}
                  </h2>
                  
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {language === 'en' 
                      ? "A rich harvest must match economic reality. Use the daily wholesale price indices calculated from the Dambulla and Madiwela dedicated economic centers to maximize market profitability. Calculate exact nitrogen splits beforehand."
                      : language === 'si'
                      ? "නිවැරදි අස්වැන්නක් නිසි වෙළෙඳපොළ වටිනාකම සමඟ සමපාත විය යුතුය. දඹුල්ල සහ මැදිවෙල ආර්ථික මධ්‍යස්ථානවල දෛනික මිල දර්ශක නිරීක්ෂණය කර උපරිම ලාභය තහවුරු කරගන්න. අවශ්‍ය යුරියා, TSP, MOP මාත්‍රාවන්ද ගණනය කරන්න."
                      : "சிறந்த அறுவடைக்கு சந்தை விலையும் சாதகமாக இருக்க வேண்டும். தம்புள்ளை மற்றும் மடிவெலை பொருளாதார மையங்களின் தினசரி மொத்த விலைகளைக் கண்காணித்து அதிக இலாபத்தைப் பெறுங்கள். உரத் தேவைகளையும் முன்கூட்டியே கணக்கிடுங்கள்."
                    }
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 hover:bg-white/[0.04] transition-colors">
                      <h4 className="text-xs font-black text-orange-400 uppercase tracking-wide font-sans">{t.tabs.market}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{lm.harvestFeatures}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 hover:bg-white/[0.04] transition-colors">
                      <h4 className="text-xs font-black text-orange-400 uppercase tracking-wide font-sans">{t.tabs.calculator}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{t.pricingCalculator}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-2">
                    <button 
                      onClick={() => setCurrentTab('prices')}
                      className="px-6 py-3.5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-extrabold text-xs rounded-xl shadow-lg transition-all duration-200 cursor-pointer flex items-center space-x-1.5"
                    >
                      <span>{lm.ctaAction}: {t.tabs.market}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => setCurrentTab('fertilizer')}
                      className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-extrabold text-xs rounded-xl transition-all duration-200 cursor-pointer flex items-center space-x-1.5"
                    >
                      <Activity className="h-4 w-4 text-orange-400" />
                      <span>{t.tabs.calculator}</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-gradient-to-br from-white/[0.02] to-white/[0.05] rounded-3xl p-6 border border-white/10 space-y-6 flex flex-col justify-center">
                  <div className="flex items-center space-x-3 text-orange-400">
                    <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-wider font-mono">{language === 'en' ? 'Wholesale Indices' : 'වෙළෙඳපොළ මිල ගණන්'}</span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 flex items-center justify-between hover:bg-white/[0.04] transition-colors">
                      <span className="text-xs font-bold text-slate-300">{language === 'en' ? 'Samba Rice (1kg)' : 'සම්බා වී (කිලෝව)'}</span>
                      <span className="text-xs font-black text-orange-400 font-mono">LKR 210.00 / kg</span>
                    </div>
                    <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 flex items-center justify-between hover:bg-white/[0.04] transition-colors">
                      <span className="text-xs font-bold text-slate-300">{language === 'en' ? 'Red Onion (1kg)' : 'රතු ලූණු (කිලෝව)'}</span>
                      <span className="text-xs font-black text-orange-400 font-mono">LKR 380.00 / kg</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* STAGE 5: PROSPER (Luxurious Emerald / Gold Dual Theme) */}
            <motion.section 
              id="prosper"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="bg-gradient-to-br from-[#0b1c12] to-[#040914] rounded-[32px] p-6 sm:p-10 shadow-2xl border border-[#10B981]/20 hover:border-amber-500/20 shadow-emerald-500/5 transition-all duration-300 relative overflow-hidden text-white"
            >
              <div className="absolute -top-4 -right-4 text-amber-500/5 pointer-events-none select-none text-[180px] font-black leading-none font-mono">05</div>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-[10px] font-black uppercase tracking-wider font-mono">{lm.prosper} • {language === 'en' ? 'Phase 05' : language === 'si' ? 'අදියර 05' : 'கட்டம் 05'}</span>
                  </div>
                  
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                    {lm.prosperSubtitle}
                  </h2>
                  
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {language === 'en' 
                      ? "Agrarian success should build inter-generational prosperity. Gain direct access to certified government subsidies and consult the Sarunena Agri-Advisor AI chatbot to troubleshoot farm logistics and leverage credit lines."
                      : language === 'si'
                      ? "කෘෂිකාර්මික සාර්ථකත්වය පරම්පරාගත සශ්‍රීකත්වයක් දක්වා වර්ධනය විය යුතුය. සහතික කළ රාජ්‍ය සහනාධාර පහසුවෙන් ලබා ගැනීමට සහ කෘෂි උපදෙස් ලබා ගැනීමට සරුනැණ AI සහාය ලබාගන්න."
                      : "விவசாய வெற்றி தலைமுறை செழிப்பை உருவாக்க வேண்டும். சான்றளிக்கப்பட்ட அரசு மானியங்களை எளிதாகப் பெற்று, விவசாய ஆலோசனைகளைப் பெற சருனேனா AI இன் உதவியை நாடுங்கள்."
                    }
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 hover:bg-white/10 transition-colors">
                      <h4 className="text-xs font-black text-amber-300 uppercase tracking-wide font-sans">{t.navSchemes}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">{lm.prosperFeatures}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 hover:bg-white/10 transition-colors">
                      <h4 className="text-xs font-black text-amber-300 uppercase tracking-wide font-sans">{t.tabs.chat}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">{t.chatbotWelcome}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-2">
                    <button 
                      onClick={() => setCurrentTab('schemes')}
                      className="px-6 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 font-extrabold text-xs rounded-xl shadow-lg transition-all duration-200 cursor-pointer flex items-center space-x-1.5"
                    >
                      <span>{lm.ctaAction}: {t.navSchemes}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => setCurrentTab('advisory')}
                      className="px-6 py-3.5 bg-zinc-900/80 text-amber-300 hover:bg-zinc-800 border border-zinc-800 font-extrabold text-xs rounded-xl transition-all duration-200 cursor-pointer flex items-center space-x-1.5"
                    >
                      <Bot className="h-4 w-4 text-amber-400" />
                      <span>{language === 'en' ? 'Agronomist AI Chat' : 'කෘෂි සහකරු සමඟ කතා කරන්න'}</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white/5 rounded-3xl p-6 border border-white/10 space-y-6 flex flex-col justify-center">
                  <div className="flex items-center space-x-3 text-amber-400">
                    <div className="bg-zinc-900 p-2.5 rounded-xl border border-white/10">
                      <Landmark className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-wider font-mono">{language === 'en' ? 'Prosperity Index' : 'සශ්‍රීකත්ව දර්ශක'}</span>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-zinc-900/60 p-4 rounded-xl border border-white/5 flex items-center justify-between hover:bg-zinc-900/80 transition-colors">
                      <span className="text-xs text-slate-300">{language === 'en' ? 'Active Subsidy Fund' : 'සක්‍රීය සහනාධාර අරමුදල'}</span>
                      <span className="text-xs font-black text-amber-400 font-mono">LKR 14,500 / acre</span>
                    </div>
                    <div className="bg-zinc-900/60 p-4 rounded-xl border border-white/5 flex items-center justify-between hover:bg-zinc-900/80 transition-colors">
                      <span className="text-xs text-slate-300">{language === 'en' ? 'Independent AI Accolades' : 'AI විශ්වාසනීයත්වය'}</span>
                      <span className="text-xs font-black text-amber-400 font-mono">99.8% Available</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

          </div>

          {/* 4. Statistics Banner in Bento Grid layout */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="stats-banner">
              
              {/* Stat 1: Active Farmers */}
              <div className="bg-gradient-to-br from-[#0c1122] to-[#0e172a] rounded-3xl p-6 border border-white/5 hover:border-emerald-500/20 shadow-2xl transition-all duration-300 flex items-center space-x-5 group">
                <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
                  <Users className="h-8 w-8" />
                </div>
                <div className="space-y-1 text-left">
                  <div className="text-3xl font-black font-sans text-white tracking-tight">
                    {farmersCount.toLocaleString()}+
                  </div>
                  <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono">{t.farmers}</p>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {language === 'en' ? 'Directly connected in our digital ecosystem' : language === 'si' ? 'අපගේ ඩිජිටල් පද්ධතියට සෘජුවම සම්බන්ධ වී ඇත' : 'எங்கள் டிஜிட்டல் அமைப்பில் நேரடியாக இணைக்கப்பட்டுள்ளது'}
                  </p>
                </div>
              </div>

              {/* Stat 2: Districts Monitored */}
              <div className="bg-gradient-to-br from-[#0c1122] to-[#0e172a] rounded-3xl p-6 border border-white/5 hover:border-sky-500/20 shadow-2xl transition-all duration-300 flex items-center space-x-5 group">
                <div className="p-4 bg-sky-500/10 rounded-2xl border border-sky-500/20 text-sky-400 transition-colors group-hover:bg-sky-500/20">
                  <Map className="h-8 w-8" />
                </div>
                <div className="space-y-1 text-left">
                  <div className="text-3xl font-black font-sans text-white tracking-tight">
                    {districtsCount}
                  </div>
                  <p className="text-xs font-bold text-sky-400 uppercase tracking-wider font-mono">
                    {language === 'en' ? 'Districts Monitored' : language === 'si' ? 'අධීක්ෂණය කරන දිස්ත්‍රික්ක' : 'கண்காணிக்கப்படும் மாவட்டங்கள்'}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {language === 'en' ? 'Covering wet, dry, and intermediate zones' : language === 'si' ? 'තෙත්, වියළි සහ අතරමැදි කලාප සියල්ල ආවරණය කරමින්' : 'ஈரமான, உலர் மற்றும் இடைநிலை மண்டலங்கள்'}
                  </p>
                </div>
              </div>

              {/* Stat 3: Farm Records Synced */}
              <div className="bg-gradient-to-br from-[#0c1122] to-[#0e172a] rounded-3xl p-6 border border-white/5 hover:border-amber-500/20 shadow-2xl transition-all duration-300 flex items-center space-x-5 group">
                <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                  <Database className="h-8 w-8" />
                </div>
                <div className="space-y-1 text-left">
                  <div className="text-3xl font-black font-sans text-white tracking-tight">
                    {schemesCount.toLocaleString()}
                  </div>
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
                    {language === 'en' ? 'FARM RECORDS SYNCED' : language === 'si' ? 'සමමුහුර්ත කළ වාර්තා' : 'ஒத்திசைக்கப்பட்ட பதிவுகள்'}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {language === 'en' ? 'Soil tests & seasonal agronomic logs' : language === 'si' ? 'පස් සාම්පල පරීක්ෂණ සහ වගා දිනපොත් දත්ත' : 'மண் சோதனைகள் மற்றும் பயிர் பதிவுகள்'}
                  </p>
                </div>
              </div>

            </div>
          </section>

        </div>
      )}
    </div>
  );
}
