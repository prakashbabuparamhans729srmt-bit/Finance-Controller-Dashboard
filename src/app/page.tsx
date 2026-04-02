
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
import { BranchPerformance } from '@/components/dashboard/branch-performance';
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
import { Toaster } from '@/components/ui/toaster';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  useEffect(() => {
    // Check for authentication session or guest mode
    const hasVisited = localStorage.getItem('vitt_visited');
    if (!hasVisited) {
      router.push('/login');
    } else {
      setIsAuthChecking(false);
    }
  }, [router]);

  if (isAuthChecking) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#070707] gap-4">
        <Loader2 className="h-10 w-10 text-[#07F1D6] animate-spin" />
        <p className="text-[#07F1D6] font-black uppercase tracking-[0.3em] text-[10px] animate-pulse">
          सिस्टम को प्रमाणित किया जा रहा है...
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#070707] text-white selection:bg-[#07F1D6]/30">
      <DashboardSidebar />
      
      <main className="flex-1 p-4 md:p-8 space-y-10 overflow-y-auto max-h-screen custom-scrollbar">
        <TopNav />
        <GrowthMetrics />
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          <RBIStats />
        </div>
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <MetricCards />
        </div>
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
        <div className="grid grid-cols-1">
          <NPATrendChart />
        </div>
        <div className="rounded-3xl border border-white/5 overflow-hidden shadow-2xl bg-[#14181B]/40 backdrop-blur-xl">
          <BankTable />
        </div>
        <BranchPerformance />
        <DataEntryForm />
        <QuickActions />

        <footer className="pt-12 pb-6 border-t border-white/5 text-center text-muted-foreground text-[10px] font-black tracking-widest uppercase opacity-50">
          <p>© 2026 वित्त नियंत्रक - उन्नत वित्तीय संस्थान निगरानी प्रणाली</p>
        </footer>
      </main>
      <AiChatbot />
      <Toaster />
    </div>
  );
}
