import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { STATE_WISE_BRANCHES } from '@/app/lib/mock-data';
import { MapPin } from 'lucide-react';

export function GeographicView() {
  return (
    <Card className="shadow-sm border-none overflow-hidden">
      <CardHeader className="pb-3 border-b border-muted/30">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <MapPin className="h-5 w-5 text-accent" />
          🗺️ भौगोलिक दृश्य (Geographic Distribution)
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-muted/30 rounded-xl flex items-center justify-center p-8 aspect-square md:aspect-auto border border-dashed">
            <div className="text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2 opacity-20" />
              <p className="text-muted-foreground font-medium">[भारत का वित्तीय मानचित्र]</p>
              <p className="text-xs text-muted-foreground italic mt-1">(Interactive Map Loading...)</p>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-sm text-muted-foreground uppercase tracking-widest">राज्यवार बैंक शाखाएं:</h4>
            {STATE_WISE_BRANCHES.map((item) => (
              <div key={item.state} className="flex justify-between items-center p-3 rounded-lg border bg-card hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${
                    item.status === 'healthy' ? 'bg-green-500' : 
                    item.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                  <span className="font-medium text-sm">{item.state}</span>
                </div>
                <span className="font-bold text-sm">{item.count} शाखाएं</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
