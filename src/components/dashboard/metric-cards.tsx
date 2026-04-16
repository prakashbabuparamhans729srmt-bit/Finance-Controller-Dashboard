
"use client"

import { Wallet, Building2, TrendingUp, AlertTriangle, ArrowUpRight, ArrowDownRight, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { DASHBOARD_METRICS } from '@/app/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from '@/hooks/use-translation';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';

const icons: Record<string, any> = {
  Wallet,
  Building2,
  TrendingUp,
  AlertTriangle
};

export function MetricCards() {
  const { toast } = useToast();
  const { t } = useTranslation();
  const firestore = useFirestore();

  const metricsQuery = useMemoFirebase(() => {
    return query(collection(firestore, 'quarterly_financial_summaries'), orderBy('endDate', 'desc'), limit(1));
  }, [firestore]);

  const { data: latestSummary, isLoading } = useCollection(metricsQuery);

  const handleCardClick = (title: string) => {
    toast({
      title: "डेटा विवरण",
      description: `${title} का विस्तृत विवरण लोड किया जा रहा है...`,
    });
  };

  const getTranslatedTitle = (title: string) => {
    if (title.includes('Total Deposits')) return t('totalDeposits');
    if (title.includes('Total Branches')) return t('totalBranches');
    if (title.includes('NPA Rate')) return t('npaRate');
    if (title.includes('Quarterly Loss')) return t('quarterlyLoss');
    return title;
  };

  // Dynamically update metrics if DB data exists
  const displayMetrics = latestSummary && latestSummary.length > 0
    ? [
        {
          title: 'कुल जमा वृद्धि (Deposit Growth)',
          value: `${latestSummary[0].totalDepositsGrowthPercentage}%`,
          change: '▲ लाइव डेटा',
          trend: 'up',
          icon: 'Wallet'
        },
        {
          title: 'नई शाखाएं (New Branches)',
          value: latestSummary[0].newBranchesCount?.toString(),
          change: '▲ इस तिमाही',
          trend: 'up',
          icon: 'Building2'
        },
        {
          title: 'NPA में कमी (NPA Reduction)',
          value: `${latestSummary[0].npaReductionPercentage}%`,
          change: '▼ सुधार',
          trend: 'up',
          icon: 'TrendingUp'
        },
        {
          title: 'नए खाते (New Accounts)',
          value: `${latestSummary[0].newAccountsCount} लाख`,
          change: '▲ विस्तार',
          trend: 'up',
          icon: 'AlertTriangle'
        }
      ]
    : DASHBOARD_METRICS;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {displayMetrics.map((metric) => {
        const Icon = icons[metric.icon] || Wallet;
        const translatedTitle = getTranslatedTitle(metric.title);
        
        return (
          <Card 
            key={metric.title} 
            onClick={() => handleCardClick(translatedTitle)}
            className="hover:shadow-primary/10 hover:bg-secondary/20 transition-all duration-500 overflow-hidden border border-white/10 shadow-2xl bg-card/40 backdrop-blur-sm group cursor-pointer rounded-3xl"
          >
            <CardContent className="p-7">
              <div className="flex justify-between items-start mb-6">
                <div className="p-4 bg-primary/10 text-primary rounded-2xl border border-primary/20 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-500">
                  {isLoading ? <Loader2 className="h-7 w-7 animate-spin" /> : <Icon className="w-7 h-7" />}
                </div>
                <div className={`flex items-center px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${metric.trend === 'up' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                  {metric.trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                  {metric.trend === 'up' ? 'Positive' : 'Attention'}
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest opacity-70">{translatedTitle}</p>
                <h3 className="text-3xl font-black tracking-tighter group-hover:text-primary transition-colors duration-300">{metric.value}</h3>
                <div className={`text-[10px] ${metric.trend === 'up' ? 'text-green-400' : 'text-red-400'} font-black bg-white/5 px-2 py-1 rounded-md w-fit border border-white/5`}>
                  {metric.change}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
