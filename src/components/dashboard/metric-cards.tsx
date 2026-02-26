import { Wallet, Building2, TrendingUp, AlertTriangle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { DASHBOARD_METRICS } from '@/app/lib/mock-data';

const icons: Record<string, any> = {
  Wallet,
  Building2,
  TrendingUp,
  AlertTriangle
};

export function MetricCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {DASHBOARD_METRICS.map((metric) => {
        const Icon = icons[metric.icon];
        return (
          <Card key={metric.title} className="hover:shadow-md transition-shadow overflow-hidden border-none shadow-sm">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                  <Icon className="w-6 h-6" />
                </div>
                <div className={`flex items-center text-xs font-medium ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {metric.trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground font-medium">{metric.title}</p>
                <h3 className="text-2xl font-bold tracking-tight">{metric.value}</h3>
                <p className={`text-xs ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'} font-semibold`}>
                  {metric.change}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
