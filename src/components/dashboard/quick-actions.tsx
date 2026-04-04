"use client"

import { PlusCircle, FileSpreadsheet, BarChart, Combine, Download, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { RbiCircularSummarizerDialog } from './rbi-circular-summarizer-dialog';

const actions = [
  { id: 'branch', icon: PlusCircle, label: 'नई शाखा जोड़ें', color: 'bg-primary/20 text-primary border-primary/30' },
  { id: 'loan', icon: FileSpreadsheet, label: 'ऋण स्वीकृति रिपोर्ट', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  { id: 'npa', icon: BarChart, label: 'NPA रिपोर्ट', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  { id: 'analysis', icon: Combine, label: 'तुलनात्मक विश्लेषण', color: 'bg-accent/20 text-accent border-accent/30' },
  { id: 'rbi', icon: FileText, label: 'RBI सारांश (AI)', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
];

export function QuickActions() {
  const { toast } = useToast();
  const [isSummarizerOpen, setIsSummarizerOpen] = useState(false);

  const handleAction = (id: string, label: string) => {
    if (id === 'rbi') {
      setIsSummarizerOpen(true);
      return;
    }
    toast({
      title: "कार्यवाई शुरू",
      description: `${label} प्रक्रिया शुरू की जा रही है...`,
    });
  };

  return (
    <Card className="shadow-2xl border border-white/5 bg-card/50 backdrop-blur-xl">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <span className="text-primary">📌</span> त्वरित कार्रवाई (Quick Actions)
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-4">
        {actions.map((action) => (
          <Button 
            key={action.id} 
            variant="outline" 
            onClick={() => handleAction(action.id, action.label)}
            className="flex-1 min-w-[140px] h-auto py-5 flex-col gap-3 hover:shadow-2xl transition-all duration-300 border-white/5 bg-secondary/50 rounded-2xl group"
          >
            <div className={`p-4 rounded-2xl border ${action.color} group-hover:scale-110 transition-transform duration-300`}>
              <action.icon className="h-6 w-6" />
            </div>
            <span className="text-xs font-bold tracking-tight">{action.label}</span>
          </Button>
        ))}
      </CardContent>
      <RbiCircularSummarizerDialog isOpen={isSummarizerOpen} onOpenChange={setIsSummarizerOpen} />
    </Card>
  );
}
