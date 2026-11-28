import React, { useState } from 'react';
import { Send, CheckCircle, Mail, MapPin, Phone, ShieldCheck, Landmark, Compass, Users, MessageSquare, TrendingUp, Clock } from 'lucide-react';
import { SRI_LANKAN_DISTRICTS } from './mockData';

export default function AboutContact({ language = 'en' }: { language?: 'en' | 'si' | 'ta' }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [district, setDistrict] = useState('Anuradhapura');
  const [success, setSuccess] = useState(false);

  const tAbout = {
    en: {
      title: "🌿 SarunenaLK Smart Agriculture Platform",
      subtitle: "Smart farming support for Sri Lankan communities with practical advice, local tools, and faster access to trusted guidance.",
      missionTitle: "Project Conception & Scope",
      missionP1: "SarunenaLK is a premium smart agricultural platform designed to provide direct, transparent agronomic support, localized climate data, and digital resources to Sri Lankan smallholder farmers.",
      missionP2: "By monitoring field conditions, providing real-time wholesale crop price trends, and facilitating active farmer registration, SarunenaLK equips growers with smart tools to bypass predatory intermediaries, cut waste, and optimize fertilizer inputs across Sri Lanka's wet, dry, and intermediate zones.",
      partnersTitle: "Technology Stack & Core Sources",
      p1: "SVD Group",
      p2: "HARTI Real-Time Pricing Index",
      p3: "Smart Agricultural Knowledge Sources",
      p4: "Smart Farmer Networks",
      formTitle: "Agronomist Support Desk",
      formSubtitle: "Submit questions about soil health, fertilizer distributions, or site pests.",
      successTitle: "Enquiry Logged Successfully",
      successSubtitle: "Your agricultural enquiry has been dispatched to our expert support team. We will review your questions and contact you with expert agronomy advice within 48 hours.",
      anotherBtn: "Submit Another Question",
      nameLabel: "Your Name",
      emailLabel: "Email Address",
      districtLabel: "District",
      enquiryLabel: "Enquiry / Message",
      placeholderEnquiry: "Describe your soil, crop variety, or question about seed distributions...",
      submitBtn: "Send Enquiry to Support Team",
      secureNotice: "Replies are routed securely via SarunenaLK Support. No charges apply."
    },
    si: {
      title: "🌿 සරුනැණLK ස්මාර්ට් කෘෂිකාර්මික පද්ධතිය",
      subtitle: "ශ්‍රී ලාංකීය ගොවීන් සඳහා සැලසුම් කර ඇති උසස් කෘෂිකාර්මික ද්වාරයකි.",
      missionTitle: "ව්‍යාපෘති සංකල්පය සහ විෂය පථය",
      missionP1: "සරුනැණ LK යනු උසස් ස්මාර්ට් කෘෂිකාර්මික පද්ධතියකි. ශ්‍රී ලාංකීය ගොවීන්ට සෘජු, විනිවිදභාවයෙන් යුත් කෘෂි උපදෙස්, දේශීය දේශගුණික දත්ත සහ ඩිජිටල් සම්පත් ලබා දීමට මෙය සකසා ඇත.",
      missionP2: "ක්ෂේත්‍ර තත්ත්වයන් නිරීක්ෂණය කිරීම, තථ්‍ය කාලීන තොග මිල දර්ශක ලබා දීම සහ සක්‍රීය ගොවි ලියාපදිංචිය සක්‍රීය කිරීම මඟින්, සරුනැණ LK ශ්‍රී ලංකාවේ වියළි හා තෙත් කලාපවල ගොවීන්ට තැරැව්කරුවන් මඟහැරීමට සහ වගාවන් සාර්ථක කර ගැනීමට ස්මාර්ට් මෙවලම් සපයයි.",
      partnersTitle: "තාක්ෂණික පද්ධතිය සහ මූලාශ්‍ර",
      p1: "SVD Group",
      p2: "HARTI වෙළඳපල මිලකරණ මධ්‍යස්ථානය",
      p3: "විශ්වාසදායක කෘෂිකාර්මික දත්ත මූලාශ්‍ර",
      p4: "ස්මාර්ට් ගොවි ජාලයන්",
      formTitle: "කෘෂි විද්‍යාඥ උපදෙස් කවුළුව",
      formSubtitle: "පස්වල සාරවත් බව, පොහොර භාවිතය හෝ පළිබෝධ හානි පිළිබඳ ප්‍රශ්න මෙහි ඉදිරිපත් කරන්න.",
      successTitle: "විමසීම සාර්ථකව වාර්තා කරන ලදී",
      successSubtitle: "ඔබේ විමසීම අපගේ සහාය කණ්ඩායම වෙත යොමු කර ඇත. අපගේ විශේෂඥ කණ්ඩායම පැය 48ක් ඇතුළත ඔබට විද්‍යුත් තැපෑලෙන් පිළිතුරු සපයනු ඇත.",
      anotherBtn: "තවත් ප්‍රශ්නයක් යොමු කරන්න",
      nameLabel: "ඔබේ නම",
      emailLabel: "විද්‍යුත් ලිපිනය",
      districtLabel: "දිස්ත්‍රික්කය",
      enquiryLabel: "විමසීම / පණිවිඩය",
      placeholderEnquiry: "ඔබේ වගා පස, බෝග වර්ගය හෝ පොහොර භාවිතය පිළිබඳ විස්තර මෙහි සටහන් කරන්න...",
      submitBtn: "විමසීම සහාය කණ්ඩායම වෙත යොමු කරන්න",
      secureNotice: "පිළිතුරු සරුනැණ LK සහාය සේවාව හරහා ආරක්ෂිතව යොමු කෙරේ. කිසිදු ගාස්තුවක් අය නොකෙරේ."
    },
    ta: {
      title: "🌿 சருனேனLK ஸ்மார்ட் விவசாயத் தளம்",
      subtitle: "இலங்கை விவசாயிகளுக்காக வடிவமைக்கப்பட்ட ஒரு பிரீமியம் ஸ்மார்ட் விவசாய இயங்குதளம்.",
      missionTitle: "திட்டத்தின் கருத்து & எல்லை",
      missionP1: "சருனேனLK என்பது ஒரு பிரீமியம் ஸ்மார்ட் விவசாய இயங்குதளமாகும். இலங்கை விவசாயிகளுக்கு நேரடி, வெளிப்படையான விவசாய ஆலோசனைகள், தட்பவெப்ப நிலை தரவுகள் மற்றும் டிஜிட்டல் வளங்களை வழங்க இது வடிவமைக்கப்பட்டுள்ளது.",
      missionP2: "வளர்ப்பு சென்சார்களில் இருந்து தரவுகளை சேகரித்தல், தினசரி சில்லறை விலை மாற்றங்களைக் கண்காணித்தல் மற்றும் செயலில் உள்ள விவசாயி பதிவை எளிதாக்குவதன் மூலம், சருனேனLK தளம் விவசாயிகளுக்கு ஸ்மார்ட் கருவிகளை வழங்குகிறது.",
      partnersTitle: "தொழில்நுட்ப கட்டமைப்பு & மூலங்கள்",
      p1: "SVD Group",
      p2: "ஹார்ட்டி (HARTI) சந்தை விலை மையம்",
      p3: "ஸ்மார்ட் விவசாய அறிவு ஆதாரங்கள்",
      p4: "ஸ்மார்ட் விவசாயி நெட்வொர்க்குகள்",
      formTitle: "விசாரணை பிரிவு",
      formSubtitle: "மண் வளம், உர விநியோகம் அல்லது பயிர் பூச்சிகள் பற்றிய கேள்விகளை சமர்ப்பிக்கவும்.",
      successTitle: "விசாரணை வெற்றிகரமாக பதிவு செய்யப்பட்டது",
      successSubtitle: "உங்கள் விசாரணை வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது. 48 மணி நேரத்திற்குள் உங்களுக்கு பதில் வழங்கப்படும்.",
      anotherBtn: "மற்றொரு கேள்வியைச் சமர்ப்பிக்கவும்",
      nameLabel: "உங்கள் பெயர்",
      emailLabel: "மின்னஞ்சல் முகவரி",
      districtLabel: "மாவட்டம்",
      enquiryLabel: "விசாரணை / செய்தி",
      placeholderEnquiry: "உங்கள் மண், பயிர் வகை அல்லது உரங்கள் பற்றிய கேள்விகளை விவரிக்கவும்...",
      submitBtn: "ஆதரவுக் குழுவிற்கு விசாரணையை அனுப்பவும்",
      secureNotice: "பதில்கள் சருனேனLK ஆதரவு மூலம் பாதுகாப்பாக அனுப்பப்படுகின்றன. கட்டணம் எதுவும் இல்லை."
    }
  }[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSuccess(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="space-y-8 sm:space-y-12 animate-fade-in" id="about-contact-section">
      
      {/* 1. PAGE HEADER */}
      <div className="space-y-2">
        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
          About Platform
        </span>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#FAF7F2] tracking-tight leading-none mt-2">
          {tAbout.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl">
          {tAbout.subtitle}
        </p>
      </div>

      {/* 2. SUMMARY SECTION */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="about-metrics-summary">
        <div className="ds-card p-4 flex flex-col justify-between">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">Active Farmers</p>
          <p className="text-2xl font-mono font-black text-emerald-400 mt-2">?+</p>
          <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-1">
            <Users className="h-3.5 w-3.5 text-emerald-400" /> island-wide growers
          </span>
        </div>
        <div className="ds-card p-4 flex flex-col justify-between">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">Sourced Advisories</p>
          <p className="text-2xl font-mono font-black text-amber-400 mt-2">32,450+</p>
          <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-1">
            <MessageSquare className="h-3.5 w-3.5 text-amber-400" /> expert recommendations
          </span>
        </div>
        <div className="ds-card p-4 flex flex-col justify-between">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">Market Ticker</p>
          <p className="text-2xl font-mono font-black text-sky-400 mt-2">Daily Live</p>
          <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-1">
            <TrendingUp className="h-3.5 w-3.5 text-sky-400" /> HARTI indices synced
          </span>
        </div>
        <div className="ds-card p-4 flex flex-col justify-between">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">Response Time</p>
          <p className="text-2xl font-mono font-black text-[#FAF7F2] mt-2">&lt; 24h</p>
          <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-1">
            <Clock className="h-3.5 w-3.5 text-emerald-400" /> expert agronomists online
          </span>
        </div>
      </div>

      {/* 3. PRIMARY CONTENT */}
      <div className="grid grid-cols-1 gap-8" id="about-primary-content">
        <div className="w-full max-w-2xl mx-auto">
          <div className="ds-card p-6 space-y-4">
            
            <div className="border-b border-white/5 pb-3">
              <h4 className="text-sm font-bold text-[#FAF7F2] tracking-tight">{tAbout.formTitle}</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">{tAbout.formSubtitle}</p>
            </div>

            {success ? (
              <div className="text-center py-8 space-y-3">
                <div className="inline-flex p-3 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
                  <CheckCircle className="h-10 w-10" />
                </div>
                <h5 className="text-xs font-bold text-[#FAF7F2]">{tAbout.successTitle}</h5>
                <p className="text-xs text-slate-500 max-w-xs mx-auto leading-normal">
                  {tAbout.successSubtitle}
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="px-4 py-2 bg-[var(--primary-color)] hover:bg-[var(--primary-hover-color)] text-white text-xs font-bold rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  {tAbout.anotherBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">{tAbout.nameLabel}</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sinura Perera"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-900/60 border border-slate-800 text-slate-100 rounded-xl py-2 px-3 focus:border-[var(--primary-color)] focus:outline-none focus:ring-1 focus:ring-[var(--primary-color)] text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">{tAbout.emailLabel}</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. sinura.perera@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900/60 border border-slate-800 text-slate-100 rounded-xl py-2 px-3 focus:border-[var(--primary-color)] focus:outline-none focus:ring-1 focus:ring-[var(--primary-color)] text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">{tAbout.districtLabel}</label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full bg-slate-900/60 border border-slate-800 text-slate-300 rounded-xl py-2 px-3 focus:border-[var(--primary-color)] focus:outline-none focus:ring-1 focus:ring-[var(--primary-color)] text-xs cursor-pointer"
                  >
                    {SRI_LANKAN_DISTRICTS.map((d) => (
                      <option key={d} value={d} className="bg-slate-900 text-slate-100">{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">{tAbout.enquiryLabel}</label>
                  <textarea
                    rows={3}
                    required
                    placeholder={tAbout.placeholderEnquiry}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-900/60 border border-slate-800 text-slate-100 rounded-xl py-2 px-3 focus:border-[var(--primary-color)] focus:outline-none focus:ring-1 focus:ring-[var(--primary-color)] text-xs"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-[var(--primary-color)] to-[var(--primary-hover-color)] text-white font-bold rounded-xl text-xs shadow-md transition-colors flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{tAbout.submitBtn}</span>
                </button>
              </form>
            )}

          </div>
        </div>

      </div>

      {/* 4. SUPPORTING CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="about-supporting-content">
        
        {/* Left: Mission & Conception */}
        <div className="lg:col-span-7 ds-card p-6 space-y-4">
          <h4 className="text-sm font-bold text-[#FAF7F2] tracking-tight flex items-center">
            <Compass className="h-5 w-5 mr-2 text-emerald-400" />
            {tAbout.missionTitle}
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            {tAbout.missionP1}
          </p>
          <p className="text-xs text-slate-400 leading-relaxed">
            {tAbout.missionP2}
          </p>
        </div>

        {/* Right: Technical Stack & Contact Info */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-emerald-500/10 p-6 rounded-3xl border border-emerald-500/20 space-y-3">
            <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">{tAbout.partnersTitle}</h4>
            <div className="grid grid-cols-2 gap-3 text-xs text-emerald-200 font-semibold">
              <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 flex items-center space-x-2 shadow-sm">
                <span className="text-base">🌾</span>
                <span className="truncate text-slate-200">{tAbout.p1}</span>
              </div>
              <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 flex items-center space-x-2 shadow-sm">
                <span className="text-base">📍</span>
                <span className="truncate text-slate-200">{tAbout.p2}</span>
              </div>
              <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 flex items-center space-x-2 shadow-sm">
                <span className="text-base">⚡</span>
                <span className="truncate text-slate-200">{tAbout.p3}</span>
              </div>
              <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 flex items-center space-x-2 shadow-sm">
                <span className="text-base">🏛️</span>
                <span className="truncate text-slate-200">{tAbout.p4}</span>
              </div>
            </div>
          </div>

          <div className="ds-card p-4 space-y-2 text-xs text-slate-400">
            <div className="flex items-center gap-2 font-bold text-[#FAF7F2] mb-1">
              <Phone className="h-4 w-4 text-emerald-400" />
              <span>Direct Support Channels</span>
            </div>
            <p><strong>Location:</strong> Colombo, Sri Lanka</p>
            <p><strong>Phone:</strong> <a href="tel:+94774470098" className="hover:underline">+94 77 447 0098</a></p>
            <p><strong>Phone:</strong> <a href="tel:+94713264178" className="hover:underline">+94 71 326 4178</a></p>
            <p><strong>E-mail:</strong> <a href="mailto:sinuradperera@gmail.com" className="hover:underline">sinuradperera@gmail.com</a></p>
            <p><strong>E-mail:</strong> <a href="mailto:bandaradulnith@gmail.com" className="hover:underline">bandaradulnith@gmail.com</a></p>
          </div>
        </div>

      </div>

      {/* 5. FOOTER */}
      <div className="border-t border-white/5 pt-4 flex items-center space-x-2 text-[10px] text-slate-500 font-medium leading-relaxed" id="about-footer-security">
        <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
        <span>{tAbout.secureNotice}</span>
      </div>

    </div>
  );
}
