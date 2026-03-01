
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
import { TopNav } from '@/components/dashboard/top-nav';
import { PrioritySectorTable } from '@/components/dashboard/priority-sector-table';
import { BankGroupTable } from '@/components/dashboard/bank-group-table';
import { GrowthMetrics } from '@/components/dashboard/growth-metrics';
import { DataEntryForm } from '@/components/dashboard/data-entry-form';
import { DigitalTransactions } from '@/components/dashboard/digital-transactions';
import { FraudVillageTracker } from '@/components/dashboard/fraud-village-tracker';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <div className="flex min-h-screen bg-background text-foreground selection:bg-primary/30">
      <DashboardSidebar />
      
      <main className="flex-1 p-6 md:p-10 space-y-10 overflow-y-auto max-h-screen custom-scrollbar">
        {/* Top Header & Navigation */}
        <TopNav />

        {/* Growth Quick View */}
        <GrowthMetrics />

        {/* Top Stats - RBI Rates */}
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          <RBIStats />
        </div>

        {/* Primary Metrics */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <MetricCards />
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

        {/* Missing Advanced Trackers Row */}
        <FraudVillageTracker />

        {/* Comparison Tables Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PrioritySectorTable />
          <BankGroupTable />
        </div>

        {/* Digital & Sector Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <DigitalTransactions />
          <SectorLoanChart />
        </div>

        {/* Main Charts Row */}
        <div className="grid grid-cols-1">
          <NPATrendChart />
        </div>

        {/* Main Data Table */}
        <div className="rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
          <BankTable />
        </div>

        {/* Branch Performance Detail */}
        <BranchPerformance />

        {/* Data Entry Form */}
        <DataEntryForm />

        {/* Quick Actions at Bottom */}
        <QuickActions />

        <footer className="pt-12 pb-6 border-t border-white/5 text-center text-muted-foreground text-[10px] font-black tracking-widest uppercase opacity-50">
          <p>© 2026 वित्त नियंत्रक - उन्नत वित्तीय संस्थान निगरानी प्रणाली</p>
        </footer>
      </main>
      <Toaster />
    </div>
  );
}
