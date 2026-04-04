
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
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // A to Z Flow: Auth Check from Local Storage for MVP
    const hasVisited = typeof window !== 'undefined' ? localStorage.getItem('vitt_visited') : null;
    if (!hasVisited) {
      router.push('/login');
    } else {
      const timer = setTimeout(() => {
        setIsAuthChecking(false);
        const isGuest = localStorage.getItem('vitt_guest') === 'true';
        toast({
          title: isGuest ? "स्वागत है (Guest Mode)" : "सिस्टम लॉगिन सफल",
          description: "उन्नत निगरानी प्रोटोकॉल 'A to Z Esh' सक्रिय कर दिया गया है।",
        });
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [router, toast]);

  if (!isMounted || isAuthChecking) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#070707] gap-6">
        <div className="relative">
          <div className="absolute inset-0 blur-[40px] bg-[#07F1D6]/30 animate-pulse rounded-full" />
          <Loader2 className="h-16 w-16 text-[#07F1D6] animate-spin relative z-10" />
        </div>
        <div className="text-center space-y-2 animate-in fade-in zoom-in duration-1000">
          <h2 className="text-[#07F1D6] font-black uppercase tracking-[0.5em] text-sm glow-text">
            सिस्टम को प्रमाणित किया जा रहा है
          </h2>
          <p className="text-muted-foreground text-[10px] uppercase tracking-widest font-bold opacity-50">
            Secure Banking Protocol v4.0 • A to Z Esh Flow Active
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#070707] text-white selection:bg-[#07F1D6]/30 overflow-hidden">
      <DashboardSidebar />
      
      <main className="flex-1 p-4 md:p-8 space-y-10 overflow-y-auto max-h-screen custom-scrollbar relative">
        {/* Futuristic Background Glows */}
        <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-[#07F1D6]/5 rounded-full blur-[150px] pointer-events-none -z-10" />
        <div className="fixed bottom-0 left-64 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />

        <TopNav />
        
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000">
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

        <footer className="pt-16 pb-8 border-t border-white/5 text-center">
          <div className="inline-block px-6 py-2 bg-white/5 rounded-full border border-white/10 mb-4">
            <p className="text-muted-foreground text-[10px] font-black tracking-[0.3em] uppercase opacity-70">
              © 2026 वित्त नियंत्रक - उन्नत वित्तीय संस्थान निगरानी प्रणाली
            </p>
          </div>
          <div className="flex items-center justify-center gap-6 text-[8px] font-bold text-primary/40 uppercase tracking-widest">
            <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> Server Status: Optimal</span>
            <span className="h-1 w-1 rounded-full bg-white/10" />
            <span>Encryption: AES-256 (Military Grade)</span>
            <span className="h-1 w-1 rounded-full bg-white/10" />
            <span>Region: India Central • A to Z Flow Active</span>
          </div>
        </footer>
      </main>
      
      <AiChatbot />
      <Toaster />
    </div>
  );
}
