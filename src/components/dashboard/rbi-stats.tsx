"use client"

import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Landmark } from "lucide-react";

export function RBIStats() {
  const { toast } = useToast();
  const rates = [
    { label: 'रेपो दर', value: '6.50%' },
    { label: 'रिवर्स रेपो', value: '5.75%' },
    { label: 'CRR', value: '4.50%' },
    { label: 'SLR', value: '18.00%' },
    { label: 'बैंक दर', value: '6.75%' },
  ];

  return (
    <Card 
      onClick={() => toast({ title: "RBI नीतियां", description: "नवीनतम RBI नीतियों और दरों का विस्तृत विवरण।" })}
      className="bg-primary text-primary-foreground shadow-[0_0_30px_rgba(7,241,214,0.2)] border-none cursor-pointer hover:scale-[1.01] transition-all duration-300 group overflow-hidden"
    >
      <CardContent className="p-0 flex flex-wrap items-center justify-around">
        <div className="flex items-center gap-3 px-8 py-6 bg-black/10 border-r border-primary-foreground/10 group-hover:bg-black/20 transition-colors">
          <Landmark className="h-6 w-6 animate-bounce" />
          <span className="text-xs font-black uppercase tracking-[0.3em] opacity-90">RBI मुख्यालय विशेष</span>
        </div>
        {rates.map((rate) => (
          <div key={rate.label} className="text-center py-6 px-4 group/item hover:bg-black/5 transition-colors flex-1">
            <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-1 group-hover/item:text-white transition-colors">{rate.label}</p>
            <p className="text-2xl font-black tracking-tighter">{rate.value}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}