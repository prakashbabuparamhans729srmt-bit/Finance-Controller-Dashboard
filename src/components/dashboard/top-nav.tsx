
"use client"

import { Home, Landmark, CreditCard, PiggyBank, BarChart3, FileText, Settings, Calendar, User, Search, Filter, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';

const navItems = [
  { id: 'home', icon: Home, label: 'होम' },
  { id: 'banks', icon: Landmark, label: 'बैंक' },
  { id: 'rbi', icon: Landmark, label: 'RBI' },
  { id: 'loans', icon: CreditCard, label: 'ऋण' },
  { id: 'deposits', icon: PiggyBank, label: 'जमा' },
  { id: 'npa', icon: BarChart3, label: 'NPA' },
  { id: 'reports', icon: FileText, label: 'रिपोर्ट' },
  { id: 'settings', icon: Settings, label: 'सेटिंग' },
];

export function TopNav() {
  const { toast } = useToast();
  const [activeId, setActiveId] = useState('home');
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    setCurrentTime(new Date().toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' }));
  }, []);

  const handleNavClick = (id: string, label: string) => {
    setActiveId(id);
    toast({
      title: `${label} सक्रिय`,
      description: `आप अब ${label} सेक्शन देख रहे हैं।`,
    });
  };

  const handleSearch = () => {
    toast({
      title: "खोज सक्रिय",
      description: "डेटाबेस में बैंक/शाखा की खोज की जा रही है...",
    });
  };

  const handleProfileClick = () => {
    toast({
      title: "एडमिन प्रोफ़ाइल",
      description: "एडमिन यूज़र लॉग इन है। सेटिंग्स खोलने के लिए क्लिक करें।",
    });
  };

  const handleNotificationClick = () => {
    toast({
      title: "सूचनाएं",
      description: "आपके पास 4 नई वित्तीय सूचनाएं हैं।",
    });
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 bg-secondary/40 p-6 rounded-3xl border border-white/5 backdrop-blur-2xl shadow-2xl">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-primary glow-text flex items-center gap-2 cursor-pointer transition-transform hover:scale-105" onClick={() => handleNavClick('home', 'होम')}>
            💰 वित्त नियंत्रक
          </h1>
          <div className="flex items-center gap-3 text-[10px] font-black text-muted-foreground bg-black/40 px-4 py-2 rounded-full border border-white/10 w-fit uppercase tracking-tighter cursor-pointer hover:bg-white/5 transition-colors"
               onClick={() => toast({ title: "प्रोफ़ाइल एवं तिथि", description: `आज की तिथि: ${currentTime}` })}>
            <Calendar className="h-3 w-3 text-primary animate-pulse" />
            <span>{currentTime || '15 मार्च 2026, सोमवार'}</span>
            <span className="h-1 w-1 rounded-full bg-white/20 mx-1" />
            <User className="h-3 w-3 text-primary" />
            <span onClick={handleProfileClick} className="hover:text-primary transition-colors">एडमिन यूजर</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
           <nav className="flex flex-wrap items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeId === item.id ? 'default' : 'ghost'}
                onClick={() => handleNavClick(item.id, item.label)}
                className={`rounded-xl h-10 px-4 gap-2 transition-all duration-300 font-bold ${
                  activeId === item.id 
                  ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(7,241,214,0.4)] scale-105" 
                  : "text-white/60 hover:bg-white/5 hover:text-primary"
                }`}
              >
                <item.icon className={`h-4 w-4 ${activeId === item.id ? 'animate-bounce' : ''}`} />
                <span className="hidden sm:inline">{item.label}</span>
              </Button>
            ))}
          </nav>
          <Button variant="ghost" size="icon" onClick={handleNotificationClick} className="relative ml-2 text-white/60 hover:text-primary hover:bg-white/5 rounded-full h-10 w-10">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full animate-ping" />
          </Button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search 
            className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors cursor-pointer" 
            onClick={handleSearch}
          />
          <Input 
            placeholder="बैंक/शाखा/खाता संख्या खोजें..." 
            className="pl-12 h-14 bg-secondary/30 border-white/10 shadow-2xl rounded-2xl focus-visible:ring-primary/50 placeholder:text-muted-foreground/40 transition-all text-base font-medium"
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <Button 
          variant="outline" 
          onClick={() => toast({ title: "फ़िल्टर सक्रिय", description: "सभी बैंकों के लिए फ़िल्टर लागू कर दिया गया है।" })}
          className="h-14 rounded-2xl gap-3 border-white/10 bg-secondary/30 hover:bg-primary/10 hover:text-primary px-6 transition-all font-bold group"
        >
          <Filter className="h-5 w-5 group-hover:rotate-180 transition-transform duration-500" />
          <span>फ़िल्टर: सभी बैंक</span>
        </Button>
      </div>
    </div>
  );
}
