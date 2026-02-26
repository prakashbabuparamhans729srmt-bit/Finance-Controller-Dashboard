import { PlusCircle, FileSpreadsheet, BarChart, Combine, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const actions = [
  { icon: PlusCircle, label: 'नई शाखा जोड़ें', color: 'bg-primary/10 text-primary' },
  { icon: FileSpreadsheet, label: 'ऋण स्वीकृति रिपोर्ट', color: 'bg-green-100 text-green-700' },
  { icon: BarChart, label: 'NPA रिपोर्ट', color: 'bg-red-100 text-red-700' },
  { icon: Combine, label: 'तुलनात्मक विश्लेषण', color: 'bg-accent/10 text-accent' },
  { icon: Download, label: 'RBI सर्कुलर', color: 'bg-purple-100 text-purple-700' },
];

export function QuickActions() {
  return (
    <Card className="shadow-sm border-none">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-bold">📌 त्वरित कार्रवाई (Quick Actions)</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-4">
        {actions.map((action) => (
          <Button 
            key={action.label} 
            variant="outline" 
            className="flex-1 min-w-[140px] h-auto py-4 flex-col gap-2 hover:shadow-md transition-all border-none bg-card"
          >
            <div className={`p-3 rounded-xl ${action.color}`}>
              <action.icon className="h-6 w-6" />
            </div>
            <span className="text-xs font-bold">{action.label}</span>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
