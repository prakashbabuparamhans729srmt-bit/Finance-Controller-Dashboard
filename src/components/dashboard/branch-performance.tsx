import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BRANCH_PERFORMANCE } from '@/app/lib/mock-data';
import { Trophy, TrendingDown } from 'lucide-react';

export function BranchPerformance() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="shadow-sm border-none overflow-hidden">
        <CardHeader className="bg-green-50/50 pb-3 border-b border-green-100">
          <CardTitle className="text-lg font-bold flex items-center gap-2 text-green-800">
            <Trophy className="h-5 w-5 text-yellow-500" />
            शीर्ष 5 शाखाएं (Top 5 Branches)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-green-100">
            {BRANCH_PERFORMANCE.top.map((branch, i) => (
              <div key={i} className="p-4 flex justify-between items-center hover:bg-green-50/30">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                    {i + 1}
                  </span>
                  <span className="font-medium">{branch.name}</span>
                </div>
                <span className="font-bold text-primary">{branch.amount}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm border-none overflow-hidden">
        <CardHeader className="bg-red-50/50 pb-3 border-b border-red-100">
          <CardTitle className="text-lg font-bold flex items-center gap-2 text-red-800">
            <TrendingDown className="h-5 w-5 text-red-500" />
            निचली 5 शाखाएं (Bottom 5 Branches)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-red-100">
            {BRANCH_PERFORMANCE.bottom.map((branch, i) => (
              <div key={i} className="p-4 flex justify-between items-center hover:bg-red-50/30">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-700 text-xs font-bold">
                    {i + 1}
                  </span>
                  <span className="font-medium">{branch.name}</span>
                </div>
                <span className="font-bold text-destructive">{branch.amount}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
