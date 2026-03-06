"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BRANCH_PERFORMANCE } from '@/app/lib/mock-data';
import { Trophy, TrendingDown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function BranchPerformance() {
  const { toast } = useToast();

  const handleBranchClick = (name: string, type: 'top' | 'bottom') => {
    toast({
      variant: type === 'top' ? 'default' : 'destructive',
      title: `${name} शाखा विवरण`,
      description: `${name} शाखा की वर्तमान वित्तीय स्थिति और प्रदर्शन का विश्लेषण लोड किया जा रहा है।`,
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card className="shadow-2xl border-white/5 bg-card/40 backdrop-blur-xl rounded-3xl overflow-hidden">
        <CardHeader className="bg-green-500/10 pb-4 border-b border-green-500/20">
          <CardTitle className="text-lg font-black flex items-center gap-3 text-green-400">
            <Trophy className="h-6 w-6 text-yellow-500 animate-bounce" />
            शीर्ष 5 शाखाएं (Top 5 Branches)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-white/5">
            {BRANCH_PERFORMANCE.top.map((branch, i) => (
              <div 
                key={i} 
                onClick={() => handleBranchClick(branch.name, 'top')}
                className="p-5 flex justify-between items-center hover:bg-green-500/5 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-green-500/20 text-green-400 text-xs font-black border border-green-500/30 group-hover:scale-110 transition-transform">
                    {i + 1}
                  </span>
                  <span className="font-bold tracking-tight text-base group-hover:text-primary transition-colors">{branch.name}</span>
                </div>
                <span className="font-black text-primary text-lg">{branch.amount}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-2xl border-white/5 bg-card/40 backdrop-blur-xl rounded-3xl overflow-hidden">
        <CardHeader className="bg-red-500/10 pb-4 border-b border-red-500/20">
          <CardTitle className="text-lg font-black flex items-center gap-3 text-red-400">
            <TrendingDown className="h-6 w-6 text-red-500 animate-pulse" />
            निचली 5 शाखाएं (Bottom 5 Branches)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-white/5">
            {BRANCH_PERFORMANCE.bottom.map((branch, i) => (
              <div 
                key={i} 
                onClick={() => handleBranchClick(branch.name, 'bottom')}
                className="p-5 flex justify-between items-center hover:bg-red-500/5 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-red-500/20 text-red-400 text-xs font-black border border-red-500/30 group-hover:scale-110 transition-transform">
                    {i + 1}
                  </span>
                  <span className="font-bold tracking-tight text-base group-hover:text-destructive transition-colors">{branch.name}</span>
                </div>
                <span className="font-black text-destructive text-lg">{branch.amount}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
