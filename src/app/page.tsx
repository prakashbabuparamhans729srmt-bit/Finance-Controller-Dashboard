"use client"

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar';
import { MetricCards } from '@/components/dashboard/metric-cards';
import { RBIStats } from '@/components/dashboard/rbi-stats';
import { BankTable } from '@/components/dashboard/bank-table';
import { NPATrendChart } from '@/components/dashboard/npa-trend-chart';
import { SectorLoanChart } from '@/components/dashboard/sector-loan-chart';
import { AlertsSection } from '@/components/dashboard/alerts-section';
import { GeographicView } from '@/components/dashboard/geographic-view';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { TopNav } from '@/components/dashboard/top-nav';
import { PrioritySectorTable } from '@/components/dashboard/priority-sector-table';
import { BankGroupTable } from '@/components/dashboard/bank-group-table';
import { GrowthMetrics } from '@/components/dashboard/growth-metrics';
import { DataEntryForm } from '@/components/dashboard/data-entry-form';
import { DigitalTransactions } from '@/components/dashboard/digital-transactions';
import { FraudVillageTracker } from '@/components/dashboard/fraud-village-tracker';
import { AiChatbot } from '@/components/dashboard/ai-chatbot';
import { BranchPerformance } from '@/components/dashboard/branch-performance';
import { Loader2, ShieldCheck, Cpu } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/firebase';

export default function Home() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const [isMounted, setIsMounted] = useState(false);
  const [bootPhase, setBootPhase] = useState(0);

  useEffect(() => {
    setIsMounted(true);
    // Simulation of system boot sequence
    const timers = [
      setTimeout(() => setBootPhase(1), 500),
      setTimeout(() => setBootPhase(2), 1200),
      setTimeout(() => setBootPhase(3), 2000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (isMounted && !isUserLoading && !user) {
      router.push('/login');
    } else if (isMounted && !isUserLoading && user) {
      toast({
        title: user.isAnonymous ? "A to Z Esh: स्वागत है (Guest Mode)" : "प्रोटोकॉल ए टू जेड ईश सक्रिय",
        description: "उन्नत निगरानी और एआई विश्लेषण सिस्टम अब ऑनलाइन है।",
      });
    }
  }, [isMounted, isUserLoading, user, router, toast]);

  if (!isMounted || isUserLoading || bootPhase < 3) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#070707] gap-8">
        <div className="relative">
          <div className="absolute inset-0 blur-[80px] bg-[#07F1D6]/30 animate-pulse rounded-full" />
          <div className="relative z-10 p-8 rounded-full border border-[#07F1D6]/20 bg-black/40 backdrop-blur-3xl shadow-[0_0_50px_rgba(7,241,214,0.1)]">
            <Loader2 className="h-16 w-16 text-[#07F1D6] animate-spin" />
          </div>
        </div>
        <div className="text-center space-y-4 animate-in fade-in zoom-in duration-1000">
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-[#07F1D6] font-black uppercase tracking-[0.8em] text-sm glow-text">
              A TO Z ESH PROTOCOL
            </h2>
            <div className="flex items-center gap-2 text-primary/60 text-[10px] uppercase font-bold tracking-widest">
              <Cpu className="h-3 w-3 animate-pulse" />
              {bootPhase === 0 && "Initializing Core..."}
              {bootPhase === 1 && "Syncing Firestore..."}
              {bootPhase === 2 && "Activating Vitt Sahayak AI..."}
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 text-muted-foreground/40 text-[9px] uppercase tracking-[0.4em] font-black">
            <ShieldCheck className="h-3 w-3" />
            SECURE BOOT v5.2 • ENCRYPTED
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#070707] text-white selection:bg-[#07F1D6]/30 overflow-hidden">
      <DashboardSidebar />
      
      <main className="flex-1 p-4 md:p-8 space-y-10 overflow-y-auto max-h-screen custom-scrollbar relative">
        <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-[#07F1D6]/5 rounded-full blur-[180px] pointer-events-none -z-10 animate-pulse-slow" />
        <div className="fixed bottom-0 left-64 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none -z-10" />

        <TopNav />
        
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <GrowthMetrics />
          <RBIStats />
          <MetricCards />

          <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
            <div className="xl:col-span-3">
              <GeographicView />
            </div>
            <div className="xl:col-span-2">
              <AlertsSection />
            </div>
          </div>

          <FraudVillageTracker />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <PrioritySectorTable />
            <BankGroupTable />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <DigitalTransactions />
            <SectorLoanChart />
          </div>

          <NPATrendChart />

          <div className="rounded-3xl border border-white/5 overflow-hidden shadow-2xl bg-[#14181B]/40 backdrop-blur-xl">
            <BankTable />
          </div>

          <BranchPerformance />
          <DataEntryForm />
          <QuickActions />
        </div>

        <footer className="pt-20 pb-10 border-t border-white/5 text-center">
          <div className="inline-block px-8 py-3 bg-white/5 rounded-full border border-white/10 mb-6 group hover:border-[#07F1D6]/30 transition-all cursor-default">
            <p className="text-muted-foreground text-[11px] font-black tracking-[0.4em] uppercase opacity-70 group-hover:text-[#07F1D6] transition-colors">
              © 2026 वित्त नियंत्रक - A TO Z ESH ADVANCED MONITORING
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 text-[9px] font-black text-primary/40 uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary animate-pulse" /> CORE STATUS: OPTIMAL</span>
            <span className="h-1 w-1 rounded-full bg-white/10" />
            <span className="flex items-center gap-2">ENCRYPTION: QUANTUM-READY AES-512</span>
            <span className="h-1 w-1 rounded-full bg-white/10" />
            <span className="flex items-center gap-2">AI ENGINE: VITT SAHAYAK ACTIVE</span>
            <span className="h-1 w-1 rounded-full bg-white/10" />
            <span className="text-[#07F1D6]">REGION: BHARAT CENTRAL</span>
          </div>
        </footer>
      </main>
      
      <AiChatbot />
    </div>
  );
}
