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
import { Toaster } from '@/components/ui/toaster';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const router = useRouter();
  const { toast } = useToast();
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  useEffect(() => {
    // Auth Check logic
    const hasVisited = typeof window !== 'undefined' ? localStorage.getItem('vitt_visited') : null;
    if (!hasVisited) {
      router.push('/login');
    } else {
      const timer = setTimeout(() => {
        setIsAuthChecking(false);
        const isGuest = localStorage.getItem('vitt_guest') === 'true';
        toast({
          title: isGuest ? "स्वागत है (Guest)" : "सिस्टम लॉगिन सफल",
          description: "उन्नत निगरानी प्रोटोकॉल सक्रिय कर दिया गया है।",
        });
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [router, toast]);

  if (isAuthChecking) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#070707] gap-4">
        <div className="relative">
          <Loader2 className="h-12 w-12 text-[#07F1D6] animate-spin" />
          <div className="absolute inset-0 blur-lg bg-[#07F1D6]/20 animate-pulse" />
        </div>
        <div className="text-center space-y-1">
          <p className="text-[#07F1D6] font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">
            सिस्टम को प्रमाणित किया जा रहा है...
          </p>
          <p className="text-muted-foreground text-[8px] uppercase tracking-widest font-bold opacity-50">Secure Banking Protocol v4.0</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#070707] text-white selection:bg-[#07F1D6]/30 overflow-hidden">
      <DashboardSidebar />
      
      <main className="flex-1 p-4 md:p-8 space-y-10 overflow-y-auto max-h-screen custom-scrollbar relative">
        {/* Futuristic Background Glows */}
        <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-[#07F1D6]/5 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="fixed bottom-0 left-64 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10" />

        <TopNav />
        
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          <GrowthMetrics />
        </div>

        <div className="animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
          <RBIStats />
        </div>

        <div className="animate-in fade-in slide-in-from-right-4 duration-700 delay-200">
          <MetricCards />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <div className="xl:col-span-3">
            <GeographicView />
          </div>
          <div className="xl:col-span-2">
            <AlertsSection />
          </div>
        </div>

        <div className="animate-in fade-in duration-1000 delay-400">
          <FraudVillageTracker />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PrioritySectorTable />
          <BankGroupTable />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <DigitalTransactions />
          <SectorLoanChart />
        </div>

        <div className="grid grid-cols-1">
          <NPATrendChart />
        </div>

        <div className="rounded-3xl border border-white/5 overflow-hidden shadow-2xl bg-[#14181B]/40 backdrop-blur-xl">
          <BankTable />
        </div>

        <BranchPerformance />
        
        <div className="animate-in zoom-in duration-700">
          <DataEntryForm />
        </div>
        
        <QuickActions />

        <footer className="pt-12 pb-6 border-t border-white/5 text-center">
          <p className="text-muted-foreground text-[10px] font-black tracking-[0.3em] uppercase opacity-50 mb-1">
            © 2026 वित्त नियंत्रक - उन्नत वित्तीय संस्थान निगरानी प्रणाली
          </p>
          <div className="flex items-center justify-center gap-4 text-[8px] font-bold text-primary/40 uppercase tracking-widest">
            <span>Server Status: Optimal</span>
            <span className="h-1 w-1 rounded-full bg-primary/40" />
            <span>Encryption: AES-256</span>
            <span className="h-1 w-1 rounded-full bg-primary/40" />
            <span>Region: India Central</span>
          </div>
        </footer>
      </main>
      
      <AiChatbot />
      <Toaster />
    </div>
  );
}