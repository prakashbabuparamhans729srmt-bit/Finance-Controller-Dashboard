
"use client"

import { Home, Landmark, FileText, Landmark as RbiIcon, CreditCard, PiggyBank, BarChart3, Settings, LogOut, ChevronRight, User, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { SettingsDialog } from './settings-dialog';
import { useAuth, useUser } from '@/firebase';
import { initiateSignOut } from '@/firebase/non-blocking-login';

export function DashboardSidebar() {
  const { toast } = useToast();
  const auth = useAuth();
  const { user } = useUser();
  const [activeId, setActiveId] = useState('home');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { t } = useTranslation();

  const navItems = [
    { id: 'home', icon: Home, label: t('home'), target: 'metrics' },
    { id: 'banks', icon: Landmark, label: t('banks'), target: 'banks' },
    { id: 'rbi', icon: RbiIcon, label: t('rbi'), target: 'rbi' },
    { id: 'loans', icon: CreditCard, label: t('loans'), target: 'fraud' },
    { id: 'npa', icon: BarChart3, label: t('npa'), target: 'npa' },
    { id: 'reports', icon: FileText, label: t('reports'), target: 'reports' },
    { id: 'settings', icon: Settings, label: t('settings'), target: null },
  ];

  const handleNavClick = (id: string, label: string, target: string | null) => {
    setActiveId(id);
    if (id === 'settings') {
      setIsSettingsOpen(true);
      return;
    }
    if (target) {
      const element = document.getElementById(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    toast({
      title: `${label} सक्रिय`,
      description: `आप अब ${label} अनुभाग में हैं।`,
    });
  };

  const handleLogout = () => {
    try {
      initiateSignOut(auth);
      toast({
        variant: "destructive",
        title: "प्रोटोकॉल समाप्त",
        description: "आप सुरक्षित रूप से लॉगआउट हो गए हैं। 'A to Z Esh' सत्र समाप्त किया गया।",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "त्रुटि",
        description: "लॉगआउट करने में समस्या हुई।",
      });
    }
  };

  const handleLogoClick = () => {
    toast({
      title: t('appTitle'),
      description: "मुख्य डैशबोर्ड रिफ्रेश किया जा रहा है...",
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside className="w-64 bg-sidebar border-r border-white/5 flex flex-col h-screen sticky top-0 z-50 shadow-[20px_0_40px_rgba(0,0,0,0.5)]">
      <div className="p-8">
        <div className="flex items-center gap-4 text-primary group cursor-pointer" onClick={handleLogoClick}>
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/30 glow-primary group-hover:bg-primary/20 transition-all duration-500">
            <PiggyBank className="w-7 h-7 animate-pulse" />
          </div>
          <span className="font-headline font-black text-2xl tracking-tighter glow-text group-hover:tracking-normal transition-all duration-500">{t('appTitle')}</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4 custom-scrollbar overflow-y-auto">
        <div className="px-4 mb-4 flex items-center justify-between">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground opacity-50">मुख्य मेनू</p>
          <ShieldCheck className="h-3 w-3 text-primary/30" />
        </div>
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            onClick={() => handleNavClick(item.id, item.label, item.target)}
            className={cn(
              "w-full justify-between h-12 px-4 rounded-2xl transition-all duration-500 group relative overflow-hidden",
              activeId === item.id 
                ? "bg-primary/10 text-primary font-black border border-primary/20" 
                : "text-sidebar-foreground/60 hover:bg-white/5 hover:text-primary"
            )}
          >
            <div className="flex items-center gap-4">
              <item.icon className={cn("w-5 h-5 transition-all duration-500", activeId === item.id && "scale-110 drop-shadow-[0_0_8px_rgba(7, 241, 214, 0.6)]")} />
              <span className="tracking-tight">{item.label}</span>
            </div>
            {activeId === item.id && <ChevronRight className="w-4 h-4 animate-in slide-in-from-left-2" />}
          </Button>
        ))}
      </nav>

      <div className="p-6 border-t border-white/5 space-y-4">
        <div 
          onClick={() => toast({ title: "प्रोफ़ाइल", description: "एडमिन यूज़र प्रोफ़ाइल सेटिंग्स सक्रिय।" })}
          className="flex items-center gap-4 px-4 py-4 rounded-2xl bg-white/5 border border-white/5 text-white group cursor-pointer hover:bg-primary/10 hover:border-primary/20 transition-all duration-500 shadow-lg relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-8 h-8 bg-primary/5 rounded-full blur-xl" />
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:scale-110 transition-transform relative z-10">
            <User className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0 relative z-10">
            <p className="text-sm font-black truncate group-hover:text-primary transition-colors">{user?.displayName || (user?.isAnonymous ? 'Guest Admin' : 'Admin')}</p>
            <p className="text-[9px] font-bold opacity-50 uppercase tracking-widest">मुख्य नियंत्रक</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          onClick={handleLogout}
          className="w-full justify-start gap-4 text-destructive/70 hover:text-destructive hover:bg-destructive/10 rounded-2xl h-12 px-4 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-black uppercase text-[10px] tracking-widest">प्रोटोकॉल समाप्त</span>
        </Button>
      </div>
      <SettingsDialog isOpen={isSettingsOpen} onOpenChange={setIsSettingsOpen} />
    </aside>
  );
}
