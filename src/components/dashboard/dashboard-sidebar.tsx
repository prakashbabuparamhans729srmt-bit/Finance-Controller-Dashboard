"use client"

import { Home, Landmark, FileText, Landmark as RbiIcon, CreditCard, PiggyBank, BarChart3, Settings, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

const navItems = [
  { id: 'home', icon: Home, label: 'होम' },
  { id: 'banks', icon: Landmark, label: 'बैंक' },
  { id: 'rbi', icon: RbiIcon, label: 'RBI' },
  { id: 'loans', icon: CreditCard, label: 'ऋण' },
  { id: 'deposits', icon: PiggyBank, label: 'जमा' },
  { id: 'npa', icon: BarChart3, label: 'NPA' },
  { id: 'reports', icon: FileText, label: 'रिपोर्ट' },
  { id: 'settings', icon: Settings, label: 'सेटिंग' },
];

export function DashboardSidebar() {
  const { toast } = useToast();
  const [activeId, setActiveId] = useState('home');

  const handleNavClick = (id: string, label: string) => {
    setActiveId(id);
    toast({
      title: `${label} सक्रिय`,
      description: `आप अब ${label} सेक्शन देख रहे हैं।`,
    });
  };

  const handleLogout = () => {
    toast({
      variant: "destructive",
      title: "लॉगआउट",
      description: "आप सुरक्षित रूप से लॉगआउट हो गए हैं।",
    });
  };

  return (
    <aside className="w-64 border-r bg-sidebar flex flex-col h-screen sticky top-0 z-20 shadow-2xl">
      <div className="p-6">
        <div className="flex items-center gap-3 text-primary">
          <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/30 glow-primary">
            <PiggyBank className="w-6 h-6" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight glow-text">वित्त नियंत्रक</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4">
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant={activeId === item.id ? 'secondary' : 'ghost'}
            onClick={() => handleNavClick(item.id, item.label)}
            className={cn(
              "w-full justify-start gap-3 h-12 px-4 rounded-xl transition-all duration-300",
              activeId === item.id 
                ? "bg-primary/10 text-primary font-bold border border-primary/20" 
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-primary"
            )}
          >
            <item.icon className={cn("w-5 h-5 transition-transform", activeId === item.id && "scale-110")} />
            <span>{item.label}</span>
          </Button>
        ))}
      </nav>

      <div className="p-4 border-t border-sidebar-border space-y-3">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-primary/5 border border-primary/10 text-primary group cursor-pointer hover:bg-primary/10 transition-colors">
          <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
            <span className="text-xs font-bold">AD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold truncate">एडमिन यूजर</p>
            <p className="text-[10px] opacity-70">मुख्य नियंत्रक</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          onClick={handleLogout}
          className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10 rounded-xl"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">लॉगआउट</span>
        </Button>
      </div>
    </aside>
  );
}