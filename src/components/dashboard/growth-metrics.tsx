"use client"

import { GROWTH_INDICATORS } from "@/app/lib/mock-data";
import { ArrowUpRight, ArrowDownRight, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function GrowthMetrics() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {GROWTH_INDICATORS.map((metric, i) => (
        <Card key={i} className="bg-secondary/20 border-white/5 rounded-2xl hover:bg-secondary/40 transition-all cursor-pointer group">
          <CardContent className="p-4 flex flex-col items-center justify-center text-center space-y-1">
            <div className={`p-2 rounded-lg ${metric.trend === 'up' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
              {metric.trend === 'up' ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
            </div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{metric.label}</p>
            <h4 className="text-lg font-black group-hover:text-primary transition-colors">{metric.value}</h4>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
