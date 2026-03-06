"use client"

import { GROWTH_INDICATORS } from "@/app/lib/mock-data";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export function GrowthMetrics() {
  const { toast } = useToast();

  const handleMetricClick = (label: string, value: string) => {
    toast({
      title: `${label} विवरण`,
      description: `वर्तमान ${label} ${value} दर्ज की गई है। विस्तृत डेटा लोड हो रहा है...`,
    });
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {GROWTH_INDICATORS.map((metric, i) => (
        <Card 
          key={i} 
          onClick={() => handleMetricClick(metric.label, metric.value)}
          className="bg-secondary/20 border-white/5 rounded-2xl hover:bg-primary/10 hover:border-primary/30 transition-all cursor-pointer group overflow-hidden"
        >
          <CardContent className="p-4 flex flex-col items-center justify-center text-center space-y-1">
            <div className={`p-2 rounded-lg transition-transform group-hover:scale-110 ${metric.trend === 'up' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
              {metric.trend === 'up' ? <ArrowUpRight className="h-5 w-5" /> : <ArrowDownRight className="h-5 w-5" />}
            </div>
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">{metric.label}</p>
            <h4 className="text-xl font-black group-hover:text-primary transition-colors tracking-tighter">{metric.value}</h4>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
