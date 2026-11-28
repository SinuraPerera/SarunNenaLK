import React, { useEffect, useState } from 'react';
import { Mail, MapPin, Sprout, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, User as UserType } from './types';
import { SRI_LANKAN_DISTRICTS } from './mockData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: UserType) => void;
  language: Language;
}

const COPY: Record<Language, {
  title: string;
  subtitle: string;
  demoNotice: string;
  demoButton: string;
  separator: string;
  name: string;
  email: string;
  district: string;
  continue: string;
  nameRequired: string;
  invalidEmail: string;
  close: string;
}> = {
  en: {
    title: 'Farmer workspace',
    subtitle: 'Create a local demo profile to explore the farming tools.',
    demoNotice: 'Demo mode only. This prototype has no server-backed accounts, passwords, or secure authentication. Do not use it to store sensitive information.',
    demoButton: 'Continue with demo farmer',
    separator: 'or create a local profile',
    name: 'Your name',
    email: 'Email address',
    district: 'District',
    continue: 'Continue',
    nameRequired: 'Enter your name to create a profile.',
    invalidEmail: 'Enter a valid email address.',
    close: 'Close sign-in dialog',
  },
  si: {
    title: 'ගොවි වැඩබිම',
    subtitle: 'කෘෂිකාර්මික මෙවලම් අත්හදා බැලීමට දේශීය ආදර්ශන පැතිකඩක් සාදන්න.',
    demoNotice: 'මෙය ආදර්ශන පද්ධතියක් පමණි. ආරක්ෂිත ගිණුම්, මුරපද හෝ සේවාදායක සත්‍යාපනය මෙහි නොමැත. සංවේදී තොරතුරු ඇතුළත් නොකරන්න.',
    demoButton: 'ආදර්ශන ගොවි ගිණුමෙන් ඉදිරියට යන්න',
    separator: 'හෝ දේශීය පැතිකඩක් සාදන්න',
    name: 'ඔබේ නම',
    email: 'විද්‍යුත් තැපැල් ලිපිනය',
    district: 'දිස්ත්‍රික්කය',
    continue: 'ඉදිරියට යන්න',
    nameRequired: 'පැතිකඩක් සෑදීමට ඔබේ නම ඇතුළත් කරන්න.',
    invalidEmail: 'නිවැරදි විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න.',
    close: 'පිවිසුම් කවුළුව වසන්න',
  },
  ta: {
    title: 'விவசாயி பணித்தளம்',
    subtitle: 'விவசாயக் கருவிகளைப் பயன்படுத்த உள்ளூர் மாதிரி சுயவிவரத்தை உருவாக்குங்கள்.',
    demoNotice: 'இது மாதிரி பயன்பாடு மட்டுமே. சேவையகக் கணக்கு, கடவுச்சொல் அல்லது பாதுகாப்பான அங்கீகாரம் இல்லை. முக்கியமான தகவல்களைச் சேமிக்க வேண்டாம்.',
    demoButton: 'மாதிரி விவசாயியாகத் தொடரவும்',
    separator: 'அல்லது உள்ளூர் சுயவிவரத்தை உருவாக்கவும்',
    name: 'உங்கள் பெயர்',
    email: 'மின்னஞ்சல் முகவரி',
    district: 'மாவட்டம்',
    continue: 'தொடரவும்',
    nameRequired: 'சுயவிவரத்தை உருவாக்க உங்கள் பெயரை உள்ளிடவும்.',
    invalidEmail: 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
    close: 'உள்நுழைவு சாளரத்தை மூடு',
  },
};

function createUser(name: string, email: string, district: string): UserType {
  return {
    name,
    email,
    phone: '',
    role: 'Farmer',
    district,
  };
}

export default function AuthModal({ isOpen, onClose, onSuccess, language }: AuthModalProps) {
  const copy = COPY[language];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('Anuradhapura');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) setError('');
  }, [isOpen]);

  const startDemo = () => {
    onSuccess(createUser('Demo Farmer', 'demo@sarunena.local', 'Anuradhapura'));
    onClose();
  };

  const createLocalProfile = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedName) {
      setError(copy.nameRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(copy.invalidEmail);
      return;
    }

    onSuccess(createUser(trimmedName, trimmedEmail, district));
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4" role="presentation">
          <motion.button
            type="button"
            aria-label={copy.close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm cursor-default"
          />
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-slate-950 text-white shadow-2xl"
          >
            <header className="flex items-start justify-between gap-4 border-b border-white/10 bg-white/[0.03] p-6">
              <div className="flex gap-3">
                <span className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-emerald-300">
                  <Sprout className="h-6 w-6" />
                </span>
                <div>
                  <h2 id="auth-modal-title" className="text-xl font-black">{copy.title}</h2>
                  <p className="mt-1 text-sm text-slate-400">{copy.subtitle}</p>
                </div>
              </div>
              <button onClick={onClose} aria-label={copy.close} className="rounded-xl p-2 text-slate-400 hover:bg-white/10 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="space-y-5 p-6">
              <p className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-100">
                {copy.demoNotice}
              </p>

              <button
                type="button"
                onClick={startDemo}
                className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                {copy.demoButton}
              </button>

              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <span className="h-px flex-1 bg-white/10" />
                {copy.separator}
                <span className="h-px flex-1 bg-white/10" />
              </div>

              <form onSubmit={createLocalProfile} className="space-y-4">
                {error && <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-300">{copy.name}</span>
                  <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 focus-within:ring-2 focus-within:ring-emerald-400/50">
                    <User className="h-4 w-4 text-slate-500" />
                    <input
                      autoComplete="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-600"
                      maxLength={80}
                      required
                    />
                  </span>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-300">{copy.email}</span>
                  <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 focus-within:ring-2 focus-within:ring-emerald-400/50">
                    <Mail className="h-4 w-4 text-slate-500" />
                    <input
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-600"
                      maxLength={254}
                      required
                    />
                  </span>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-300">{copy.district}</span>
                  <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 focus-within:ring-2 focus-within:ring-emerald-400/50">
                    <MapPin className="h-4 w-4 text-slate-500" />
                    <select
                      value={district}
                      onChange={(event) => setDistrict(event.target.value)}
                      className="w-full bg-transparent py-3 text-sm text-white outline-none"
                    >
                      {SRI_LANKAN_DISTRICTS.map((item) => <option key={item} value={item} className="bg-slate-900">{item}</option>)}
                    </select>
                  </span>
                </label>

                <button type="submit" className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
                  {copy.continue}
                </button>
              </form>
            </div>
          </motion.section>
        </div>
      )}
    </AnimatePresence>
  );
}
