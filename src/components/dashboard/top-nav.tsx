
"use client"

import { Home, Landmark, CreditCard, PiggyBank, BarChart3, FileText, Settings, Calendar, User, Search, Filter, Bell, Languages, Mic, MicOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import { useLanguage, LanguageCode } from '@/context/language-context';
import { useTranslation } from '@/hooks/use-translation';
import { SettingsDialog } from './settings-dialog';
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
  { code: 'as', label: 'অসমীয়া (Assamese)' },
  { code: 'or', label: 'ଓଡ଼ିଆ (Odia)' },
  { code: 'ne', label: 'नेपाली (Nepali)' },
  { code: 'ko', label: 'कोंकणी (Konkani)' },
  { code: 'mn', label: 'মৈতৈলোন্ (Manipuri)' },
  { code: 'br', label: 'बड़ो (Bodo)' },
  { code: 'do', label: 'डोगरी (Dogri)' },
  { code: 'sd', label: 'सिन्धी (Sindhi)' },
  { code: 'sat', label: 'संताली (Santhali)' },
  { code: 'mai', label: 'मैथिली (Maithili)' },
  { code: 'sa', label: 'संस्कृतम् (Sanskrit)' },
];

export function TopNav() {
  const { toast } = useToast();
  const [activeId, setActiveId] = useState('home');
  const [currentTime, setCurrentTime] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { setLanguage } = useLanguage();
  const { t } = useTranslation();

  const navItems = [
    { id: 'home', icon: Home, label: t('home') },
    { id: 'banks', icon: Landmark, label: t('banks') },
    { id: 'rbi', icon: Landmark, label: t('rbi') },
    { id: 'loans', icon: CreditCard, label: t('loans') },
    { id: 'deposits', icon: PiggyBank, label: t('deposits') },
    { id: 'npa', icon: BarChart3, label: t('npa') },
    { id: 'reports', icon: FileText, label: t('reports') },
    { id: 'settings', icon: Settings, label: t('settings') },
  ];

  useEffect(() => {
    setCurrentTime(new Date().toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' }));
  }, []);

  const handleNavClick = (id: string, label: string) => {
    if (id === 'settings') {
      setIsSettingsOpen(true);
      return;
    }
    setActiveId(id);
    toast({
      title: `${label} सक्रिय`,
      description: `आप अब ${label} सेक्शन देख रहे हैं।`,
    });
  };

  const handleSearch = () => {
    toast({
      title: "खोज सक्रिय",
      description: `"${searchQuery}" की खोज की जा रही है...`,
    });
  };

  const toggleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({
        title: "क्षमा करें",
        description: "आपका ब्राउज़र वॉयस इनपुट का समर्थन नहीं करता है।",
      });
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
      toast({
        title: "वॉयस इनपुट",
        description: `खोजें: ${transcript}`,
      });
    };
    recognition.start();
  };

  const handleLanguageChange = (code: LanguageCode, label: string) => {
    setLanguage(code);
    toast({
      title: "भाषा बदली गई",
      description: `अब ऐप ${label} में प्रदर्शित हो रहा है।`,
    });
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-[#161C21]/40 p-6 rounded-3xl border border-white/5 backdrop-blur-2xl shadow-2xl">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-[#07F1D6] flex items-center gap-2 cursor-pointer transition-transform hover:scale-105" style={{ textShadow: '0 0 10px rgba(7, 241, 214, 0.4)' }} onClick={() => handleNavClick('home', t('home'))}>
            💰 {t('appTitle')}
          </h1>
          <div className="flex items-center gap-3 text-[10px] font-black text-muted-foreground bg-black/40 px-4 py-2 rounded-full border border-white/10 w-fit uppercase tracking-tighter cursor-pointer hover:bg-white/5 transition-colors">
            <Calendar className="h-3 w-3 text-[#07F1D6] animate-pulse" />
            <span>{currentTime || '15 मार्च 2026, सोमवार'}</span>
            <span className="h-1 w-1 rounded-full bg-white/20 mx-1" />
            <User className="h-3 w-3 text-[#07F1D6]" />
            <span className="hover:text-[#07F1D6] transition-colors">{t('admin')} यूजर</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="rounded-xl h-10 gap-2 border-white/10 bg-black/20 text-white hover:bg-[#07F1D6]/10 hover:text-[#07F1D6] transition-all">
                <Languages className="h-4 w-4" />
                <span className="hidden lg:inline">{t('language')}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-[#14181B] border-white/10 max-h-[300px] overflow-y-auto custom-scrollbar w-56 text-white">
              {languagesList.map((lang) => (
                <DropdownMenuItem 
                  key={lang.code} 
                  onClick={() => handleLanguageChange(lang.code, lang.label)}
                  className="hover:bg-[#07F1D6]/20 cursor-pointer focus:bg-[#07F1D6]/20 focus:text-white"
                >
                  {lang.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <nav className="flex flex-wrap items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeId === item.id ? 'default' : 'ghost'}
                onClick={() => handleNavClick(item.id, item.label)}
                className={`rounded-xl h-10 px-4 gap-2 transition-all duration-300 font-bold ${
                  activeId === item.id 
                  ? "bg-[#07F1D6] text-[#070707] shadow-[0_0_20px_rgba(7,241,214,0.4)] scale-105" 
                  : "text-white/60 hover:bg-white/5 hover:text-[#07F1D6]"
                }`}
              >
                <item.icon className={`h-4 w-4 ${activeId === item.id ? 'animate-bounce' : ''}`} />
                <span className="hidden sm:inline">{item.label}</span>
              </Button>
            ))}
          </nav>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search 
            className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-[#07F1D6] transition-colors cursor-pointer" 
            onClick={handleSearch}
          />
          <Input 
            placeholder={t('searchPlaceholder')} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 pr-12 h-14 bg-[#161C21]/30 border-white/10 shadow-2xl rounded-2xl focus-visible:ring-[#07F1D6]/50 placeholder:text-muted-foreground/40 transition-all text-base font-medium text-white"
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleVoiceSearch}
            className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-xl h-10 w-10 transition-all ${isListening ? 'text-red-500 bg-red-500/10' : 'text-muted-foreground hover:text-[#07F1D6]'}`}
          >
            {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </Button>
        </div>
        <Button 
          variant="outline" 
          onClick={() => toast({ title: "फ़िल्टर सक्रिय", description: "सभी बैंकों के लिए फ़िल्टर लागू कर दिया गया है।" })}
          className="h-14 rounded-2xl gap-3 border-white/10 bg-[#161C21]/30 text-white hover:bg-[#07F1D6]/10 hover:text-[#07F1D6] px-6 transition-all font-bold group"
        >
          <Filter className="h-5 w-5 group-hover:rotate-180 transition-transform duration-500" />
          <span>{t('filterLabel')}</span>
        </Button>
      </div>

      <SettingsDialog isOpen={isSettingsOpen} onOpenChange={setIsSettingsOpen} />
    </div>
  );
}
