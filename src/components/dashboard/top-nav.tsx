
"use client"

import { Home, Landmark, CreditCard, BarChart3, Settings, Calendar, User, Search, Filter, Mic, MicOff, Loader2, Languages, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import { useLanguage, LanguageCode } from '@/context/language-context';
import { useTranslation } from '@/hooks/use-translation';
import { SettingsDialog } from './settings-dialog';
import { BANK_DETAILS } from '@/app/lib/mock-data';
import { useUser } from '@/firebase';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const languagesList: { code: LanguageCode; label: string }[] = [
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'bn', label: 'বাংলা (Bengali)' },
  { code: 'mr', label: 'मराठी (Marathi)' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'gu', label: 'ગુજરાતી (Gujarati)' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ (Punjabi)' },
  { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
  { code: 'ml', label: 'മലയാളം (Malayalam)' },
];

export function TopNav() {
  const { toast } = useToast();
  const { user } = useUser();
  const [activeId, setActiveId] = useState('home');
  const [currentTime, setCurrentTime] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCrawling, setIsCrawling] = useState(false);
  const { setLanguage } = useLanguage();
  const { t } = useTranslation();

  const navItems = [
    { id: 'home', icon: Home, label: t('home'), target: 'metrics' },
    { id: 'banks', icon: Landmark, label: t('banks'), target: 'banks' },
    { id: 'rbi', icon: Landmark, label: t('rbi'), target: 'rbi' },
    { id: 'loans', icon: CreditCard, label: t('loans'), target: 'fraud' },
    { id: 'npa', icon: BarChart3, label: t('npa'), target: 'npa' },
  ];

  useEffect(() => {
    const updateTime = () => {
      // Defer date string generation to client side to avoid hydration mismatch
      setCurrentTime(new Date().toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleNavClick = (id: string, label: string, target?: string) => {
    setActiveId(id);
    if (target) {
      const element = document.getElementById(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    toast({
      title: `${label} सक्रिय`,
      description: `आप अब ${label} सेक्शन देख रहे हैं।`,
    });
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) return;

    setIsCrawling(true);
    setTimeout(() => {
      setIsCrawling(false);
      const bankResult = BANK_DETAILS.find(b => b.name.toLowerCase().includes(searchQuery.toLowerCase()));
      if (bankResult) {
        toast({
          title: "खोज परिणाम सफल",
          description: `${bankResult.name} का डेटा मिल गया है। सिस्टम वहां स्क्रॉल कर रहा है।`,
        });
        const banksEl = document.getElementById('banks');
        if (banksEl) banksEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        toast({
          title: "खोज सक्रिय",
          description: `"${searchQuery}" के लिए कोई सटीक परिणाम नहीं मिला। वैश्विक डेटाबेस स्कैन किया जा रहा है।`,
        });
      }
    }, 1500);
  };

  const toggleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({ title: "क्षमा करें", description: "आपका ब्राउज़र वॉयस इनपुट का समर्थन नहीं करता है।" });
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'hi-IN';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      handleSearch();
    };
    recognition.start();
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-[#161C21]/60 p-8 rounded-[2.5rem] border border-white/5 backdrop-blur-3xl shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#07F1D6]/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 animate-pulse" />
        
        <div className="space-y-3 relative z-10">
          <h1 className="text-4xl font-black text-[#07F1D6] flex items-center gap-3 cursor-pointer transition-all hover:scale-105" style={{ textShadow: '0 0 20px rgba(7, 241, 214, 0.5)' }}>
            <span className="bg-[#07F1D6]/10 p-3 rounded-2xl border border-[#07F1D6]/20 shadow-xl">🏦</span>
            {t('appTitle')}
          </h1>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-4 text-[11px] font-black text-muted-foreground bg-black/40 px-5 py-2.5 rounded-full border border-white/10 w-fit uppercase tracking-[0.2em] shadow-lg">
              <Calendar className="h-4 w-4 text-[#07F1D6] animate-pulse" />
              <span>{currentTime || "लोड हो रहा है..."}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              <User className="h-4 w-4 text-[#07F1D6]" />
              <span className="text-primary-foreground/80">{user?.displayName || (user?.isAnonymous ? 'Guest Admin' : 'Admin User')}</span>
            </div>
            <div className="flex items-center gap-2 text-[9px] font-black text-green-400 bg-green-500/10 px-4 py-2 rounded-full border border-green-500/20 uppercase tracking-[0.3em]">
              <Activity className="h-3 w-3 animate-pulse" />
              SYSTEM LIVE: A TO Z ESH PROTOCOL
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="rounded-2xl h-12 gap-3 border-white/10 bg-black/20 text-white hover:bg-[#07F1D6]/20 hover:text-[#07F1D6] transition-all px-5">
                <Languages className="h-5 w-5" />
                <span className="hidden md:inline font-bold">{t('language')}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-[#14181B]/95 backdrop-blur-2xl border-white/10 rounded-2xl w-56 text-white shadow-2xl">
              {languagesList.map((lang) => (
                <DropdownMenuItem key={lang.code} onClick={() => setLanguage(lang.code)} className="hover:bg-[#07F1D6]/20 rounded-xl mx-1 my-1 py-3 px-4 font-bold cursor-pointer">
                  {lang.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <nav className="flex flex-wrap items-center gap-2">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeId === item.id ? 'default' : 'ghost'}
                onClick={() => handleNavClick(item.id, item.label, item.target)}
                className={`rounded-2xl h-12 px-6 gap-3 transition-all font-black uppercase text-[10px] tracking-widest ${
                  activeId === item.id 
                  ? "bg-[#07F1D6] text-[#070707] shadow-[0_0_30px_rgba(7,241,214,0.4)]" 
                  : "text-white/60 hover:bg-white/10 hover:text-[#07F1D6]"
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </Button>
            ))}
            <Button variant="ghost" size="icon" onClick={() => setIsSettingsOpen(true)} className="rounded-2xl h-12 w-12 text-white/60 hover:bg-white/10 hover:text-primary">
              <Settings className="h-6 w-6" />
            </Button>
          </nav>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 z-10">
            {isCrawling ? <Loader2 className="h-6 w-6 text-[#07F1D6] animate-spin" /> : <Search className="h-6 w-6 text-muted-foreground group-focus-within:text-[#07F1D6] transition-colors" />}
          </div>
          <Input 
            placeholder={isCrawling ? "सिस्टम स्कैन किया जा रहा है..." : t('searchPlaceholder')} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-14 pr-24 h-16 bg-[#161C21]/40 border-white/10 shadow-2xl rounded-3xl focus-visible:ring-[#07F1D6]/50 transition-all text-lg font-bold backdrop-blur-md"
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <Button 
              variant="ghost" size="icon" onClick={toggleVoiceSearch}
              className={`rounded-2xl h-11 w-11 transition-all ${isListening ? 'text-red-500 bg-red-500/10 animate-pulse' : 'text-muted-foreground hover:text-[#07F1D6]'}`}
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </Button>
            <Button onClick={handleSearch} className="bg-[#07F1D6] text-[#070707] hover:bg-[#07F1D6]/80 rounded-2xl h-11 px-4 font-black">SEARCH</Button>
          </div>
        </div>
        <Button 
          variant="outline" onClick={() => toast({ title: "फ़िल्टर सक्रिय", description: "उन्नत फ़िल्टरिंग सक्रिय हो गई है।" })}
          className="h-16 rounded-3xl gap-4 border-white/10 bg-[#161C21]/40 text-white hover:bg-[#07F1D6]/10 px-8 transition-all font-black shadow-2xl backdrop-blur-md"
        >
          <Filter className="h-6 w-6" />
          <span>ADVANCED FILTERS</span>
        </Button>
      </div>

      <SettingsDialog isOpen={isSettingsOpen} onOpenChange={setIsSettingsOpen} />
    </div>
  );
}
