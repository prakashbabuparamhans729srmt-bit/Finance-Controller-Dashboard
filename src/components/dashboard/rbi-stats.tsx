import { Card, CardContent } from "@/components/ui/card";

export function RBIStats() {
  const rates = [
    { label: 'रेपो दर', value: '6.50%' },
    { label: 'रिवर्स रेपो', value: '5.75%' },
    { label: 'CRR', value: '4.50%' },
    { label: 'SLR', value: '18.00%' },
    { label: 'बैंक दर', value: '6.75%' },
  ];

  return (
    <Card className="bg-primary text-primary-foreground shadow-lg border-none">
      <CardContent className="p-4 flex flex-wrap items-center justify-around gap-4">
        <div className="flex items-center gap-2 border-r border-primary-foreground/20 pr-6">
          <span className="text-sm font-bold opacity-80 uppercase tracking-widest">RBI मुख्यालय विशेष</span>
        </div>
        {rates.map((rate) => (
          <div key={rate.label} className="text-center">
            <p className="text-xs opacity-80 mb-0.5">{rate.label}</p>
            <p className="text-xl font-bold">{rate.value}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
