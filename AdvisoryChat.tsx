import React, { useState, useRef, useEffect } from 'react';
import { Send, Sprout, Bot, User as UserIcon, RefreshCw, MessageSquare, Compass, Check } from 'lucide-react';
import { Message, Language } from './types';

interface AdvisoryChatProps {
  language: Language;
}

const CHAT_COPY: Record<Language, {
  welcome: string;
  active: string;
  knowledgeBase: string;
  reset: string;
  clearConfirm: string;
  clear: string;
  cancel: string;
  topicsTitle: string;
  topicsDescription: string;
  serviceTitle: string;
  serviceOffline: string;
  serviceChecking: string;
  serviceUsing: (provider: string) => string;
  status: Record<'checking' | 'connected' | 'ready' | 'offline' | 'error', string>;
  quickAdvice: string;
  placeholder: string;
  askLabel: string;
  sendLabel: string;
  tooLong: string;
  messageLimit: string;
  timeout: string;
  unavailable: string;
  serviceError: string;
}> = {
  en: {
    welcome: "Ayubowan! Welcome to Sarunena LK's Agri-Advisor. I can help with crop diseases, organic fertilizers, seasonal calendars, and practical farming questions in Sri Lanka.",
    active: 'Active',
    knowledgeBase: 'Sri Lankan agriculture advisor',
    reset: 'Reset',
    clearConfirm: 'Clear all messages?',
    clear: 'Yes, clear',
    cancel: 'Cancel',
    topicsTitle: 'Topics I can help with:',
    topicsDescription: 'Tea cultivation, fertilizer planning, onion diseases, paddy water management, and crop rotations.',
    serviceTitle: 'Sarunena AI service',
    serviceOffline: 'The server administrator needs to configure the AI provider.',
    serviceChecking: 'Checking the server-configured AI service.',
    serviceUsing: (provider) => `Using the server-configured ${provider} service.`,
    status: { checking: 'Checking', connected: 'Connected', ready: 'Ready', offline: 'Not configured', error: 'Unavailable' },
    quickAdvice: 'Quick advice:',
    placeholder: 'Ask about fertilizers, crops, pests, or farming...',
    askLabel: 'Ask Sarunena AI',
    sendLabel: 'Send message',
    tooLong: 'Message too long. Please keep it under 1000 characters.',
    messageLimit: 'You have reached the maximum number of messages for this session. Please reset the chat to continue.',
    timeout: 'The AI request timed out. Please try again.',
    unavailable: 'The AI service is unavailable. Please try again.',
    serviceError: 'The AI service could not answer. Check the server configuration and try again.',
  },
  si: {
    welcome: 'ආයුබෝවන්! සරුනැණ LK කෘෂි උපදේශක වෙත සාදරයෙන් පිළිගනිමු. බෝග රෝග, කාබනික පොහොර, වගා කාලසටහන් සහ ශ්‍රී ලංකාවේ ගොවිතැන පිළිබඳ ප්‍රායෝගික ගැටලු සඳහා මට ඔබට සහාය විය හැකියි.',
    active: 'සක්‍රියයි',
    knowledgeBase: 'ශ්‍රී ලංකා කෘෂිකර්ම උපදේශක',
    reset: 'නැවත සකසන්න',
    clearConfirm: 'සියලුම පණිවිඩ මකා දමන්නද?',
    clear: 'ඔව්, මකා දමන්න',
    cancel: 'අවලංගු කරන්න',
    topicsTitle: 'මට සහාය විය හැකි මාතෘකා:',
    topicsDescription: 'තේ වගාව, පොහොර සැලසුම් කිරීම, ලූනු රෝග, වී වගාවේ ජල කළමනාකරණය සහ බෝග මාරුව.',
    serviceTitle: 'සරුනැණ AI සේවාව',
    serviceOffline: 'සේවාදායක පරිපාලකයා AI සේවාව සකස් කළ යුතුය.',
    serviceChecking: 'සේවාදායකයේ AI සේවාව පරීක්ෂා කරමින්...',
    serviceUsing: (provider) => `සේවාදායකයේ ${provider} සේවාව භාවිත කරයි.`,
    status: { checking: 'පරීක්ෂා කරමින්', connected: 'සම්බන්ධයි', ready: 'සූදානම්', offline: 'සකස් කර නැත', error: 'ලබාගත නොහැක' },
    quickAdvice: 'ඉක්මන් උපදෙස්:',
    placeholder: 'පොහොර, බෝග, පළිබෝධ හෝ ගොවිතැන ගැන විමසන්න...',
    askLabel: 'සරුනැණ AI වෙතින් විමසන්න',
    sendLabel: 'පණිවිඩය යවන්න',
    tooLong: 'පණිවිඩය දිග වැඩියි. කරුණාකර අකුරු 1000කට අඩුවෙන් ලියන්න.',
    messageLimit: 'මෙම සැසියේ උපරිම පණිවිඩ ගණනට ළඟා වී ඇත. දිගටම යාමට සංවාදය නැවත සකසන්න.',
    timeout: 'AI පිළිතුර ලබාගැනීමට කාලය ඉක්මවා ගියා. කරුණාකර නැවත උත්සාහ කරන්න.',
    unavailable: 'AI සේවාව මේ මොහොතේ ලබාගත නොහැක. කරුණාකර නැවත උත්සාහ කරන්න.',
    serviceError: 'AI සේවාවට පිළිතුරු දීමට නොහැකි විය. සේවාදායක සැකසුම් පරීක්ෂා කර නැවත උත්සාහ කරන්න.',
  },
  ta: {
    welcome: 'வணக்கம்! சருநென LK வேளாண் ஆலோசகருக்கு வரவேற்கிறோம். பயிர் நோய்கள், இயற்கை உரங்கள், பருவகால அட்டவணைகள் மற்றும் இலங்கை விவசாயம் தொடர்பான நடைமுறை கேள்விகளில் உதவுகிறேன்.',
    active: 'செயலில்',
    knowledgeBase: 'இலங்கை வேளாண் ஆலோசகர்',
    reset: 'மீட்டமை',
    clearConfirm: 'அனைத்து செய்திகளையும் நீக்கவா?',
    clear: 'ஆம், நீக்கு',
    cancel: 'ரத்து செய்',
    topicsTitle: 'நான் உதவக்கூடிய தலைப்புகள்:',
    topicsDescription: 'தேயிலை சாகுபடி, உரத் திட்டமிடல், வெங்காய நோய்கள், நெல் வயல் நீர் மேலாண்மை மற்றும் பயிர் சுழற்சி.',
    serviceTitle: 'சருநென AI சேவை',
    serviceOffline: 'சேவையக நிர்வாகி AI சேவையை அமைக்க வேண்டும்.',
    serviceChecking: 'சேவையக AI சேவையைச் சரிபார்க்கிறது...',
    serviceUsing: (provider) => `சேவையகத்தின் ${provider} சேவை பயன்படுத்தப்படுகிறது.`,
    status: { checking: 'சரிபார்க்கிறது', connected: 'இணைக்கப்பட்டது', ready: 'தயார்', offline: 'அமைக்கப்படவில்லை', error: 'கிடைக்கவில்லை' },
    quickAdvice: 'விரைவு ஆலோசனை:',
    placeholder: 'உரம், பயிர்கள், பூச்சிகள் அல்லது விவசாயம் பற்றி கேளுங்கள்...',
    askLabel: 'சருநென AI-யிடம் கேளுங்கள்',
    sendLabel: 'செய்தியை அனுப்பு',
    tooLong: 'செய்தி மிக நீளமாக உள்ளது. 1000 எழுத்துகளுக்குள் எழுதவும்.',
    messageLimit: 'இந்த அமர்விற்கான அதிகபட்ச செய்தி எண்ணிக்கையை அடைந்துவிட்டீர்கள். தொடர உரையாடலை மீட்டமைக்கவும்.',
    timeout: 'AI பதில் வருவதற்கான நேரம் முடிந்தது. மீண்டும் முயற்சிக்கவும்.',
    unavailable: 'AI சேவை இப்போது கிடைக்கவில்லை. மீண்டும் முயற்சிக்கவும்.',
    serviceError: 'AI சேவையால் பதிலளிக்க முடியவில்லை. சேவையக அமைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
  },
};

const QUICK_QUESTIONS: Record<Language, string[]> = {
  en: ['How should I fertilize paddy?', 'What pests affect green chilli?', 'How can I qualify for an organic subsidy?', 'Can I grow red onion in Jaffna?'],
  si: ['වී වගාවට පොහොර යොදන්නේ කෙසේද?', 'අමු මිරිස්වලට වැළඳෙන පළිබෝධ මොනවාද?', 'කාබනික වගා සහනාධාරයක් ලබාගන්නේ කෙසේද?', 'යාපනයේ රතු ලූනු වගා කළ හැකිද?'],
  ta: ['நெற்பயிருக்கு உரமிடுவது எப்படி?', 'பச்சை மிளகாயைப் பாதிக்கும் பூச்சிகள் எவை?', 'இயற்கை விவசாய மானியம் பெறுவது எப்படி?', 'யாழ்ப்பாணத்தில் சிவப்பு வெங்காயம் பயிரிடலாமா?'],
};

function createWelcomeMessage(language: Language): Message {
  return {
    id: 'msg-1',
    sender: 'bot',
    text: CHAT_COPY[language].welcome,
    timestamp: new Date(),
  };
}

export default function AdvisoryChat({ language }: AdvisoryChatProps) {
  const copy = CHAT_COPY[language];
  const [messages, setMessages] = useState<Message[]>(() => [createWelcomeMessage(language)]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [messageCount, setMessageCount] = useState(0);
  const [apiConnectionStatus, setApiConnectionStatus] = useState<'checking' | 'ready' | 'connected' | 'offline' | 'error'>('checking');
  const [configuredProvider, setConfiguredProvider] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    setMessages((current) => current.length === 1 && current[0].id === 'msg-1'
      ? [createWelcomeMessage(language)]
      : current);
  }, [language]);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/health', { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error('Unable to check AI service status.');
        return res.json();
      })
      .then((data) => {
        setConfiguredProvider(typeof data.provider === 'string' ? data.provider : null);
        setApiConnectionStatus(data.aiEnabled ? 'ready' : 'offline');
      })
      .catch((error) => {
        if (error instanceof Error && error.name === 'AbortError') return;
        setApiConnectionStatus('error');
      });

    return () => controller.abort();
  }, []);

  const quickQuestions = [
    ...QUICK_QUESTIONS[language],
  ];

  const handleSend = async (textToSend: string) => {
    const messageText = textToSend.trim();
    if (!messageText || messageText.length > 1000) {
      if (textToSend.length > 1000) {
        alert(copy.tooLong);
      }
      return;
    }

    // Simple rate limiting: max 30 messages per session
    if (messageCount >= 30) {
      alert(copy.messageLimit);
      return;
    }

    setMessageCount(prev => prev + 1);

    // Add user message
    const userMsg: Message = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text: messageText,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    let timeoutId: number | undefined;

    try {
      const historyToSend = messages.slice(-10).map(msg => ({
        role: msg.sender === 'bot' ? 'assistant' : 'user',
        text: msg.text
      }));

      const controller = new AbortController();
      timeoutId = window.setTimeout(() => controller.abort(), 60000);

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...historyToSend, { role: 'user', text: messageText }],
          context: { language }
        }),
        signal: controller.signal
      });

      if (!res.ok) {
        throw new Error(copy.serviceError);
      }

      const data = await res.json();
      if (!data.text) {
        throw new Error("No response content from Advisory AI server");
      }
      setApiConnectionStatus(data.mode === 'live' ? 'connected' : 'ready');

      const botMsg: Message = {
        id: `msg-bot-${Date.now()}`,
        sender: 'bot',
        text: data.text,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setApiConnectionStatus('error');
      const botMsg: Message = {
        id: `msg-bot-${Date.now()}`,
        sender: 'bot',
        text: err instanceof Error && err.name === 'AbortError'
          ? copy.timeout
          : err instanceof Error
            ? err.message
            : copy.unavailable,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
      setIsTyping(false);
    }
  };

  return (
    <div className="ds-card flex flex-col h-[600px] overflow-hidden border border-white/5" id="advisory-chat-container">
      
      {/* Bot Chat Header */}
      <div className="bg-slate-950/40 p-4 text-white flex items-center justify-between border-b border-white/5 relative">
        <div className="flex items-center space-x-3">
          <div className="bg-emerald-500/10 p-2 rounded-2xl border border-emerald-500/20">
            <Bot className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h4 className="font-bold text-xs sm:text-sm leading-none text-[#FFFDF7]">Sarunena Agri-Advisor AI</h4>
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-black text-[9px] px-1.5 py-0.5 rounded tracking-wide uppercase leading-none">{copy.active}</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">{copy.knowledgeBase}</p>
          </div>
        </div>

        <button
          onClick={() => {
            if (messages.length > 1) {
              setShowResetConfirm(true);
            } else {
              setMessages([createWelcomeMessage(language)]);
              setMessageCount(0);
            }
          }}
          className="text-[10px] text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 px-2.5 py-1.5 rounded-xl border border-white/5 transition-all flex items-center space-x-1 cursor-pointer"
        >
          <RefreshCw className="h-3 w-3" />
          <span>{copy.reset}</span>
        </button>

        {showResetConfirm && (
          <div className="absolute right-4 top-16 bg-slate-900 border border-white/10 text-[#FAF7F2] p-3.5 rounded-xl shadow-2xl z-20 w-48">
            <p className="text-[11px] font-bold mb-2.5">{copy.clearConfirm}</p>
            <div className="flex space-x-2">
              <button
                onClick={() => {
                  setMessages([createWelcomeMessage(language)]);
                  setMessageCount(0);
                  setShowResetConfirm(false);
                }}
                className="flex-1 bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-bold py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                {copy.clear}
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 bg-white/10 text-slate-300 text-[10px] font-bold py-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
              >
                {copy.cancel}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Messages area */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-950/20" aria-live="polite">
        
        {/* Advisor Credentials Info Card */}
        <div className="bg-amber-500/[0.03] border border-amber-500/10 p-3.5 rounded-2xl text-[11px] text-slate-300 space-y-1.5 max-w-xl mx-auto">
          <p className="font-bold text-amber-200 flex items-center gap-1">
            <Compass className="h-4 w-4 text-amber-400" /> {copy.topicsTitle}
          </p>
          <p className="leading-relaxed font-medium">
            {copy.topicsDescription}
          </p>
        </div>

        {messages.map((msg) => {
          const isBot = msg.sender === 'bot';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}
            >
              {isBot && (
                <div className="bg-emerald-500/10 text-emerald-400 p-2 rounded-xl shrink-0 border border-emerald-500/20">
                  <Bot className="h-4 w-4" />
                </div>
              )}

              <div className={`max-w-[80%] rounded-2xl p-3.5 shadow-md text-xs leading-relaxed ${
                isBot 
                  ? 'bg-slate-900/60 text-slate-200 border border-white/5 rounded-tl-none' 
                  : 'bg-emerald-600/15 text-slate-100 border border-emerald-500/10 rounded-tr-none'
              }`}>
                {/* Text render with multi-line support */}
                <div className="whitespace-pre-line font-medium">{msg.text}</div>
                <div className={`text-[9px] mt-1.5 text-right font-mono ${isBot ? 'text-slate-500' : 'text-emerald-400/60'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              {!isBot && (
                <div className="bg-emerald-500/10 text-emerald-400 p-2 rounded-xl shrink-0 border border-emerald-500/20">
                  <UserIcon className="h-4 w-4" />
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-start gap-2.5 justify-start">
            <div className="bg-emerald-500/10 text-emerald-400 p-2 rounded-xl border border-emerald-500/20">
              <Bot className="h-4 w-4" />
            </div>
            <div className="bg-slate-900/60 text-slate-400 rounded-2xl rounded-tl-none p-3.5 shadow-sm text-xs flex items-center space-x-1.5 border border-white/5">
              <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-bounce"></span>
              <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}

        <div ref={scrollRef}></div>
      </div>

      <div className="p-3 bg-slate-950/40 border-t border-white/5 space-y-3 shrink-0">
        <div className="rounded-2xl border border-white/5 bg-slate-950/40 p-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-[#FAF7F2]">{copy.serviceTitle}</p>
              <p className="text-[10px] text-slate-400">
                {apiConnectionStatus === 'offline'
                  ? copy.serviceOffline
                  : configuredProvider
                    ? copy.serviceUsing(configuredProvider === 'huggingface' ? 'Hugging Face' : 'Gemini')
                    : copy.serviceChecking}
              </p>
            </div>
            <div className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold self-start sm:self-center ${apiConnectionStatus === 'connected' || apiConnectionStatus === 'ready' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : apiConnectionStatus === 'error' ? 'bg-red-500/10 text-red-300 border border-red-500/20' : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'}`}>
              {apiConnectionStatus === 'connected' || apiConnectionStatus === 'ready' ? <Check className="h-3 w-3" /> : <MessageSquare className="h-3 w-3" />}
              {copy.status[apiConnectionStatus]}
            </div>
          </div>
        </div>

        {/* Suggested Quick Question Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto scrollbar-none py-1">
          <span className="text-[9px] font-black text-slate-500 shrink-0 uppercase tracking-wider">{copy.quickAdvice}</span>
          {quickQuestions.map((question, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(question)}
              className="bg-slate-950/40 hover:bg-emerald-500/10 hover:text-emerald-400 hover:border-emerald-500/20 border border-white/5 text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm cursor-pointer whitespace-nowrap transition-all text-slate-300"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Message Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="p-4 bg-slate-950/40 border-t border-white/5 flex items-center space-x-2 shrink-0"
      >
        <label htmlFor="agri-chat-input" className="sr-only">{copy.askLabel}</label>
        <input
          id="agri-chat-input"
          type="text"
          placeholder={copy.placeholder}
          value={input}
          onChange={(e) => {
            if (e.target.value.length <= 1000) {
              setInput(e.target.value);
            }
          }}
          className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30 bg-slate-900/60 text-slate-200"
          maxLength={1000}
          disabled={isTyping}
          aria-label={copy.askLabel}
        />
        <button
          type="submit"
          className="p-2.5 bg-emerald-600 text-white hover:bg-emerald-500 rounded-xl shadow-lg transition-all cursor-pointer shrink-0 disabled:opacity-55"
          aria-label={copy.sendLabel}
          disabled={isTyping || input.trim().length === 0}
        >
          <Send className="h-4.5 w-4.5" />
        </button>
      </form>

    </div>
  );
}
