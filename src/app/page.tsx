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

export default function Home() {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <DashboardSidebar />
      
      <main className="flex-1 p-6 md:p-10 space-y-8 overflow-y-auto max-h-screen">
        {/* Top Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 bg-background/80 backdrop-blur-md z-10 py-2">
          <div className="space-y-1">
            <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">💰 वित्त नियंत्रक डैशबोर्ड</h1>
            <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
              <Calendar className="h-4 w-4" />
              <span>15 मार्च 2026, सोमवार</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative w-64 md:w-80 hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="बैंक/शाखा/खाता संख्या खोजें..." 
                className="pl-10 h-10 bg-card border-none shadow-sm rounded-xl focus-visible:ring-accent"
              />
            </div>
            <Button variant="outline" size="icon" className="rounded-xl border-none shadow-sm bg-card hover:bg-muted relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-background" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-xl border-none shadow-sm bg-card hover:bg-muted">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </header>

        {/* Top Stats - RBI Rates */}
        <RBIStats />

        {/* Primary Metrics */}
        <MetricCards />

        {/* Main Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NPATrendChart />
          <SectorLoanChart />
        </div>

        {/* Geographic & Alerts Row */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          <div className="xl:col-span-3">
            <GeographicView />
          </div>
          <div className="xl:col-span-2">
            <AlertsSection />
          </div>
        </div>

        {/* Main Data Table */}
        <BankTable />

        {/* Branch Performance Detail */}
        <BranchPerformance />

        {/* Quick Actions at Bottom */}
        <QuickActions />

        <footer className="pt-8 border-t text-center text-muted-foreground text-sm">
          <p>© 2026 वित्त नियंत्रक - वित्तीय संस्थान निगरानी प्रणाली। सर्वाधिकार सुरक्षित।</p>
        </footer>
      </main>
    </div>
  );
}
