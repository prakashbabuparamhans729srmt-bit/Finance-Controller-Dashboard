import { Home, Landmark, FileText, Landmark as RbiIcon, CreditCard, PiggyBank, BarChart3, Settings, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { icon: Home, label: 'होम', active: true },
  { icon: Landmark, label: 'बैंक' },
  { icon: RbiIcon, label: 'RBI' },
  { icon: CreditCard, label: 'ऋण' },
  { icon: PiggyBank, label: 'जमा' },
  { icon: BarChart3, label: 'NPA' },
  { icon: FileText, label: 'रिपोर्ट' },
  { icon: Settings, label: 'सेटिंग' },
];

export function DashboardSidebar() {
  return (
    <aside className="w-64 border-r bg-card flex flex-col h-screen sticky top-0">
      <div className="p-6">
        <div className="flex items-center gap-3 text-primary">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <PiggyBank className="w-6 h-6" />
          </div>
          <span className="font-headline font-bold text-xl">वित्त नियंत्रक</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant={item.active ? 'secondary' : 'ghost'}
            className={cn(
              "w-full justify-start gap-3 h-11 px-3",
              item.active && "bg-primary/5 text-primary font-medium hover:bg-primary/10"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Button>
        ))}
      </nav>

      <div className="p-4 border-t space-y-2">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-accent/5 text-accent">
          <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
            <span className="text-xs font-bold">AD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">एडमिन</p>
            <p className="text-xs opacity-70">15 मार्च 2026</p>
          </div>
        </div>
        <Button variant="ghost" className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/5">
          <LogOut className="w-5 h-5" />
          <span>लॉगआउट</span>
        </Button>
      </div>
    </aside>
  );
}
