"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { STATE_WISE_BRANCHES } from '@/app/lib/mock-data';
import { MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function GeographicView() {
  const { toast } = useToast();

  const handleStateClick = (state: string) => {
    toast({
      title: `${state} डेटा`,
      description: `${state} राज्य के विस्तृत बैंकिंग विस्तार की रिपोर्ट लोड हो रही है...`,
    });
  };

  return (
    <Card className="shadow-sm border-none overflow-hidden bg-card/40 backdrop-blur-xl">
      <CardHeader className="pb-3 border-b border-white/5">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <MapPin className="h-5 w-5 text-accent" />
          🗺️ भौगोलिक दृश्य (Geographic Distribution)
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div 
            onClick={() => toast({ title: "मानचित्र सक्रिय", description: "भारत का वित्तीय मानचित्र इंटरैक्टिव मोड में है।" })}
            className="bg-muted/30 rounded-xl flex items-center justify-center p-8 aspect-square md:aspect-auto border border-dashed border-white/10 hover:bg-muted/50 transition-all cursor-pointer group"
          >
            <div className="text-center group-hover:scale-110 transition-transform duration-500">
              <MapPin className="h-12 w-12 text-primary mx-auto mb-2 opacity-40 animate-pulse" />
              <p className="text-primary font-black uppercase tracking-widest text-xs">[भारत का वित्तीय मानचित्र]</p>
              <p className="text-[10px] text-muted-foreground italic mt-2">(Interactive Map Loading...)</p>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-black text-[10px] text-muted-foreground uppercase tracking-[0.3em]">राज्यवार बैंक शाखाएं:</h4>
            {STATE_WISE_BRANCHES.map((item) => (
              <div 
                key={item.state} 
                onClick={() => handleStateClick(item.state)}
                className="flex justify-between items-center p-4 rounded-2xl border border-white/5 bg-secondary/20 hover:bg-primary/10 hover:border-primary/20 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full group-hover:animate-ping ${
                    item.status === 'healthy' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 
                    item.status === 'warning' ? 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]' : 
                    'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]'
                  }`} />
                  <span className="font-bold text-sm tracking-tight">{item.state}</span>
                </div>
                <span className="font-black text-sm text-primary">{item.count} शाखाएं</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
