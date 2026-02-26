"use client"

import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar';
import { MetricCards } from '@/components/dashboard/metric-cards';
import { RBIStats } from '@/components/dashboard/rbi-stats';
import { BankTable } from '@/components/dashboard/bank-table';
import { NPATrendChart } from '@/components/dashboard/npa-trend-chart';
import { SectorLoanChart } from '@/components/dashboard/sector-loan-chart';
import { AlertsSection } from '@/components/dashboard/alerts-section';
import { BranchPerformance } from '@/components/dashboard/branch-performance';
import { GeographicView } from '@/components/dashboard/geographic-view';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { Search, Bell, User, Calendar } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  const { toast } = useToast();

  const handleNotificationClick = () => {
    toast({
      title: "सूचनाएं",
      description: "आपके पास 3 नई सूचनाएं हैं।",
    });
  };

  const handleUserClick = () => {
    toast({
      title: "प्रोफाइल",
      description: "प्रोफाइल सेटिंग्स लोड हो रही हैं...",
    });
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground selection:bg-primary/30">
      <DashboardSidebar />
      
      <main className="flex-1 p-6 md:p-10 space-y-8 overflow-y-auto max-h-screen custom-scrollbar">
        {/* Top Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 sticky top-0 bg-background/60 backdrop-blur-xl z-10 py-4 mb-2">
          <div className="space-y-1">
            <h1 className="text-4xl font-headline font-black text-primary tracking-tighter glow-text">💰 वित्त नियंत्रक</h1>
            <div className="flex items-center gap-2 text-muted-foreground text-sm font-semibold bg-white/5 px-3 py-1 rounded-full w-fit border border-white/10">
              <Calendar className="h-4 w-4 text-primary" />
              <span>15 मार्च 2026, सोमवार</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative w-64 md:w-96 hidden sm:block group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input 
                placeholder="बैंक/शाखा/खाता संख्या खोजें..." 
                className="pl-12 h-12 bg-secondary/50 border-white/5 shadow-2xl rounded-2xl focus-visible:ring-primary/50 placeholder:text-muted-foreground/50 transition-all focus:bg-secondary/80"
              />
            </div>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={handleNotificationClick}
              className="rounded-2xl border-white/5 shadow-2xl bg-secondary/50 hover:bg-primary/20 hover:text-primary relative h-12 w-12 transition-all duration-300 group"
            >
              <Bell className="h-5 w-5 group-hover:animate-bounce" />
              <span className="absolute top-3 right-3 h-2.5 w-2.5 bg-destructive rounded-full border-2 border-background animate-pulse" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={handleUserClick}
              className="rounded-2xl border-white/5 shadow-2xl bg-secondary/50 hover:bg-primary/20 hover:text-primary h-12 w-12 transition-all duration-300"
            >
              <User className="h-5 w-5" />
            </Button>
          </div>
        </header>

        {/* Top Stats - RBI Rates */}
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          <RBIStats />
        </div>

        {/* Primary Metrics */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <MetricCards />
        </div>

        {/* Main Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <NPATrendChart />
          <SectorLoanChart />
        </div>

        {/* Geographic & Alerts Row */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
          <div className="xl:col-span-3">
            <GeographicView />
          </div>
          <div className="xl:col-span-2">
            <AlertsSection />
          </div>
        </div>

        {/* Main Data Table */}
        <div className="rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
          <BankTable />
        </div>

        {/* Branch Performance Detail */}
        <BranchPerformance />

        {/* Quick Actions at Bottom */}
        <QuickActions />

        <footer className="pt-12 pb-6 border-t border-white/5 text-center text-muted-foreground text-xs font-medium tracking-widest uppercase opacity-50">
          <p>© 2026 वित्त नियंत्रक - उन्नत वित्तीय संस्थान निगरानी प्रणाली</p>
        </footer>
      </main>
      <Toaster />
    </div>
  );
}