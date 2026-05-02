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
import { Loader2, ShieldCheck, Cpu, Zap, Lock, Globe, Terminal } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';

export default function Home() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [bootPhase, setBootPhase] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [isBootStarted, setIsBootStarted] = useState(false);

  // Authenticated redirect logic
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [isUserLoading, user, router]);

  // A to Z Esh Boot Sequence & Log Simulation
  useEffect(() => {
    if (user && !isUserLoading && !isBootStarted) {
      setIsBootStarted(true);
      const logSequence = [
        "Initializing A to Z Esh Core Protocol...",
        "Establishing Secure Quantum Node: Bharat-Central-01",
        "Loading AES-512 Encryption Layers...",
        "Authenticating with RBI Secure Mainframe...",
        "Syncing Multi-State Banking Data...",
        "Activating AI Neural Core: Vitt Sahayak...",
        "Deploying Fraud Detection Matrix...",
        "Protocol A to Z Esh: FULLY ACTIVE & STABLE"
      ];

      let currentLogIndex = 0;
      const logInterval = setInterval(() => {
        if (currentLogIndex < logSequence.length) {
          const timestamp = new Date().toLocaleTimeString();
          setLogs(prev => [...prev, `[${timestamp}] ${logSequence[currentLogIndex]}`]);
          currentLogIndex++;
        } else {
          clearInterval(logInterval);
        }
      }, 350);

      const t1 = setTimeout(() => setBootPhase(1), 800);
      const t2 = setTimeout(() => setBootPhase(2), 2000);
      const t3 = setTimeout(() => setBootPhase(3), 3500);
      
      const welcomeTimer = setTimeout(() => {
         if (user) {
           toast({
            title: user.isAnonymous ? "स्वागत है (Guest Mode)" : "प्रोटोकॉल ए टू जेश सक्रिय",
            description: "उन्नत निगरानी और एआई विश्लेषण सिस्टम अब पूरी तरह चालू है।",
          });
         }
      }, 3800);

      // Warm up Firestore connection during boot
      const warmupFirestore = async () => {
        try {
          if (firestore) {
            await getDoc(doc(firestore, 'system', 'heartbeat'));
          }
        } catch (e) {
          // silent fail
        }
      };
      warmupFirestore();

      return () => {
        clearInterval(logInterval);
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(welcomeTimer);
      };
    }
  }, [user, isUserLoading, isBootStarted, toast, firestore]);

  // Loading Screen for A to Z Esh Protocol
  if (isUserLoading || (user && bootPhase < 3)) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#070707] gap-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="w-full h-[1px] bg-[#07F1D6] animate-scan shadow-[0_0_10px_#07F1D6]" />
        </div>
        
        <div className="relative">
          <div className="absolute inset-0 blur-[80px] bg-[#07F1D6]/30 animate-pulse rounded-full" />
          <div className="relative z-10 p-10 rounded-full border border-[#07F1D6]/20 bg-black/40 backdrop-blur-3xl shadow-[0_0_50px_rgba(7,241,214,0.1)]">
            <div className="relative flex items-center justify-center">
              <Loader2 className="h-24 w-24 text-[#07F1D6] animate-spin" />
              <ShieldCheck className="absolute h-8 w-8 text-[#07F1D6] animate-pulse-glow" />
            </div>
          </div>
        </div>
        
        <div className="text-center space-y-6 animate-in fade-in zoom-in duration-1000 z-10">
          <div className="flex flex-col items-center gap-3">
            <h2 className="text-[#07F1D6] font-black uppercase tracking-[1em] text-lg glow-text">
              A TO Z E SH PROTOCOL
            </h2>
            <div className="flex items-center gap-3 text-primary/60 text-xs uppercase font-bold tracking-widest px-8 py-3 bg-white/5 rounded-full border border-white/10 min-w-[400px] justify-center backdrop-blur-md">
              <Cpu className="h-4 w-4 animate-pulse" />
              {!user && "Authenticating Admin..."}
              {user && bootPhase === 0 && "Initializing Core Systems..."}
              {user && bootPhase === 1 && "Syncing Encryption Keys..."}
              {user && bootPhase === 2 && "Activating AI Core: Vitt Sahayak..."}
            </div>
          </div>

          <div className="w-[450px] bg-black/60 border border-white/5 rounded-xl p-4 font-mono text-[10px] text-primary/40 text-left space-y-1 h-40 overflow-hidden shadow-2xl relative mx-auto">
             <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-primary/5 to-transparent opacity-20" />
            {logs.map((log, i) => (
              <div key={i} className="flex gap-2 animate-in slide-in-from-left-2 duration-300">
                <span className="text-[#07F1D6]/20">{'>>'}</span>
                <span className="opacity-80">{log}</span>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-3 gap-8 px-4 opacity-40 max-w-md mx-auto">
            <div className="flex flex-col items-center gap-2">
              <Lock className="h-4 w-4 text-primary" />
              <span className="text-[8px] font-black tracking-widest uppercase">Encryption: AES-512</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Globe className="h-4 w-4 text-primary" />
              <span className="text-[8px] font-black tracking-widest uppercase">Node: Bharat-Central</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-[8px] font-black tracking-widest uppercase">System: Optimal</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-[#070707] text-white selection:bg-[#07F1D6]/30 overflow-hidden">
      <DashboardSidebar />
      
      <main className="flex-1 p-4 md:p-8 space-y-12 overflow-y-auto max-h-screen custom-scrollbar relative scroll-smooth">
        <div className="fixed top-0 right-0 w-[1000px] h-[1000px] bg-[#07F1D6]/5 rounded-full blur-[200px] pointer-events-none -z-10 animate-pulse-slow" />
        <div className="fixed bottom-0 left-64 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[180px] pointer-events-none -z-10" />

        <TopNav />
        
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
          <div className="flex items-center justify-between p-6 bg-[#14181B]/40 border border-white/5 rounded-[2rem] backdrop-blur-xl group hover:border-[#07F1D6]/20 transition-all">
            <div className="flex items-center gap-6">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:scale-110 transition-transform">
                <Terminal className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary">A TO Z E SH ACTIVE</h4>
                <p className="text-[10px] text-muted-foreground font-bold">Secure Monitoring Session: {user.uid.slice(0, 12)}... [STABLE]</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <div className="text-right">
                <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground opacity-50">LATENCY</p>
                <p className="text-xs font-bold text-green-400">12ms</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground opacity-50">NODE</p>
                <p className="text-xs font-bold text-primary">BHARAT-01</p>
              </div>
            </div>
          </div>

          <section id="metrics">
            <GrowthMetrics />
          </section>
          
          <section id="rbi">
            <RBIStats />
          </section>

          <MetricCards />

          <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
            <div className="xl:col-span-3">
              <GeographicView />
            </div>
            <div className="xl:col-span-2">
              <AlertsSection />
            </div>
          </div>

          <section id="fraud">
            <FraudVillageTracker />
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <PrioritySectorTable />
            <BankGroupTable />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <DigitalTransactions />
            <SectorLoanChart />
          </div>

          <section id="npa">
            <NPATrendChart />
          </section>

          <section id="banks" className="rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl bg-[#14181B]/40 backdrop-blur-xl">
            <BankTable />
          </section>

          <BranchPerformance />
          
          <section id="reports">
            <DataEntryForm />
          </section>
          
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#07F1D6]/20 to-primary/20 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <QuickActions />
          </div>
        </div>

        <footer className="pt-24 pb-12 border-t border-white/5 text-center">
          <div className="inline-block px-10 py-4 bg-white/5 rounded-full border border-white/10 mb-8 group hover:border-[#07F1D6]/30 transition-all cursor-default">
            <p className="text-muted-foreground text-[12px] font-black tracking-[0.5em] uppercase opacity-70 group-hover:text-[#07F1D6] transition-colors">
              © 2026 वित्त नियंत्रक - A TO Z E SH ADVANCED MONITORING
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-10 text-[10px] font-black text-primary/40 uppercase tracking-[0.3em]">
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary animate-pulse" /> SYSTEM: OPTIMAL</span>
            <span className="h-1 w-1 rounded-full bg-white/10" />
            <span className="flex items-center gap-2">ENCRYPTION: AES-512 ACTIVE</span>
            <span className="h-1 w-1 rounded-full bg-white/10" />
            <span className="flex items-center gap-2"><Zap className="h-3 w-3" /> AI CORE: ONLINE</span>
            <span className="h-1 w-1 rounded-full bg-white/10" />
            <span className="text-[#07F1D6]">BHARAT CENTRAL v5.8</span>
          </div>
        </footer>
      </main>
      
      <AiChatbot />
    </div>
  );
}
