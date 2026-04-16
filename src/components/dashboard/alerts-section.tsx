
"use client"

import { AlertCircle, AlertTriangle, CheckCircle, Info, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';

const MOCK_ALERTS = [
  { type: 'critical', text: 'PNB और Bank of Baroda की NPA दर 10% से अधिक, तत्काल समीक्षा', icon: AlertCircle, color: 'text-red-400 bg-red-500/10 border-red-500/20' },
  { type: 'warning', text: 'कृषि ऋण में 15% की गिरावट, लक्ष्य से कम', icon: AlertTriangle, color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' },
  { type: 'success', text: 'HDFC Bank ने सर्वश्रेष्ठ NPA दर (4.0%) दर्ज की', icon: CheckCircle, color: 'text-green-400 bg-green-500/10 border-green-500/20' },
  { type: 'info', text: 'RBI ने रेपो दर में 0.25% की कटौती की, 1 अप्रैल से लागू', icon: Info, color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
];

export function AlertsSection() {
  const { toast } = useToast();
  const firestore = useFirestore();

  const alertsQuery = useMemoFirebase(() => {
    return query(collection(firestore, 'alerts'), orderBy('triggerDate', 'desc'), limit(10));
  }, [firestore]);

  const { data: dbAlerts, isLoading } = useCollection(alertsQuery);

  const getAlertIcon = (type: string) => {
    switch (type?.toLowerCase()) {
      case 'critical': return AlertCircle;
      case 'warning': return AlertTriangle;
      case 'success': return CheckCircle;
      default: return Info;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type?.toLowerCase()) {
      case 'critical': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'warning': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'success': return 'text-green-400 bg-green-500/10 border-green-500/20';
      default: return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
    }
  };

  const handleAlertClick = (alert: any) => {
    toast({
      variant: alert.type?.toLowerCase() === 'critical' ? 'destructive' : 'default',
      title: "अलर्ट विवरण",
      description: alert.message || alert.text,
    });
  };

  const displayAlerts = dbAlerts && dbAlerts.length > 0 
    ? dbAlerts.map(a => ({
        type: a.type,
        text: a.message,
        icon: getAlertIcon(a.type),
        color: getAlertColor(a.type)
      }))
    : MOCK_ALERTS;

  return (
    <Card className="shadow-2xl border-white/5 bg-card/40 backdrop-blur-xl rounded-3xl overflow-hidden h-full">
      <CardHeader className="pb-3 border-b border-white/5">
        <CardTitle className="text-lg font-black flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-500 animate-pulse" />
            ⚠️ अलर्ट एवं सूचनाएं (Alerts)
          </div>
          {isLoading && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        {displayAlerts.map((alert, i) => {
          const Icon = alert.icon;
          return (
            <div 
              key={i} 
              onClick={() => handleAlertClick(alert)}
              className={`p-4 rounded-2xl border flex items-center gap-4 transition-all hover:scale-[1.02] cursor-pointer group ${alert.color}`}
            >
              <Icon className="h-6 w-6 shrink-0 group-hover:scale-125 transition-transform" />
              <span className="text-sm font-bold tracking-tight leading-tight">{alert.text}</span>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
