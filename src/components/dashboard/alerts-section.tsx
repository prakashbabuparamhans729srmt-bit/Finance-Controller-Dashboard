import { AlertCircle, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const alerts = [
  { type: 'critical', text: 'PNB और Bank of Baroda की NPA दर 10% से अधिक, तत्काल समीक्षा', icon: AlertCircle, color: 'text-red-600 bg-red-50 border-red-100' },
  { type: 'warning', text: 'कृषि ऋण में 15% की गिरावट, लक्ष्य से कम', icon: AlertTriangle, color: 'text-yellow-600 bg-yellow-50 border-yellow-100' },
  { type: 'success', text: 'HDFC Bank ने सर्वश्रेष्ठ NPA दर (4.0%) दर्ज की', icon: CheckCircle, color: 'text-green-600 bg-green-50 border-green-100' },
  { type: 'info', text: 'RBI ने रेपो दर में 0.25% की कटौती की, 1 अप्रैल से लागू', icon: Info, color: 'text-blue-600 bg-blue-50 border-blue-100' },
];

export function AlertsSection() {
  return (
    <Card className="shadow-sm border-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-orange-500" />
          ⚠️ अलर्ट एवं सूचनाएं (Alerts & Notifications)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((alert, i) => (
          <div 
            key={i} 
            className={`p-3 rounded-lg border flex items-center gap-3 transition-transform hover:scale-[1.01] ${alert.color}`}
          >
            <alert.icon className="h-5 w-5 shrink-0" />
            <span className="text-sm font-medium">{alert.text}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
