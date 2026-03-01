"use client"

import { Home, Landmark, CreditCard, PiggyBank, BarChart3, FileText, Settings, Calendar, User, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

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

  const handleNavClick = (id: string, label: string) => {
    setActiveId(id);
    toast({
      title: `${label} सक्रिय`,
      description: `आप अब ${label} सेक्शन देख रहे हैं।`,
    });
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-secondary/30 p-6 rounded-3xl border border-white/5 backdrop-blur-xl">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-primary glow-text flex items-center gap-2">
            💰 वित्त नियंत्रक
          </h1>
          <div className="flex items-center gap-3 text-xs font-bold text-muted-foreground bg-black/20 px-4 py-2 rounded-full border border-white/5 w-fit">
            <Calendar className="h-3.5 w-3.5 text-primary" />
            <span>15 मार्च 2026, सोमवार</span>
            <span className="h-1 w-1 rounded-full bg-white/20 mx-1" />
            <User className="h-3.5 w-3.5 text-primary" />
            <span>एडमिन यूजर</span>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-2">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant={activeId === item.id ? 'default' : 'ghost'}
              onClick={() => handleNavClick(item.id, item.label)}
              className={`rounded-xl h-10 gap-2 transition-all duration-300 font-bold ${
                activeId === item.id 
                ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(7,241,214,0.3)]" 
                : "text-white/70 hover:bg-white/5 hover:text-primary"
              }`}
            >
              <item.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{item.label}</span>
            </Button>
          ))}
        </nav>
      </header>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="बैंक/शाखा/खाता संख्या खोजें..." 
            className="pl-12 h-14 bg-secondary/50 border-white/5 shadow-2xl rounded-2xl focus-visible:ring-primary/50 placeholder:text-muted-foreground/50 transition-all text-base"
          />
        </div>
        <Button variant="outline" className="h-14 rounded-2xl gap-3 border-white/5 bg-secondary/50 hover:bg-primary/10 hover:text-primary px-6 transition-all font-bold">
          <Filter className="h-5 w-5" />
          <span>फ़िल्टर: सभी बैंक</span>
        </Button>
      </div>
    </div>
  );
}
