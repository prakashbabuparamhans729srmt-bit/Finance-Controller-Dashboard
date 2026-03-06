"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FRAUD_ALERTS, VILLAGE_TRACKER } from "@/app/lib/mock-data";
import { ShieldAlert, Home, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export function FraudVillageTracker() {
  const { toast } = useToast();

  const handleFraudClick = (bank: string, type: string) => {
    toast({
      variant: "destructive",
      title: "सुरक्षा अलर्ट",
      description: `${bank} में ${type} की घटना दर्ज की गई। सुरक्षा टीम को सूचित किया गया है।`,
    });
  };

  const handleVillageClick = (district: string) => {
    toast({
      title: "शाखा विस्तार योजना",
      description: `${district} जिले में बैंकिंग शाखा खोलने की प्रक्रिया शुरू की जा रही है।`,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Fraud Alerts */}
      <Card className="bg-card/40 border-white/5 shadow-2xl rounded-3xl backdrop-blur-xl overflow-hidden">
        <CardHeader className="border-b border-white/5 bg-destructive/5">
          <CardTitle className="text-xl font-black flex items-center gap-3">
            <ShieldAlert className="h-7 w-7 text-destructive animate-pulse glow-text" />
            धोखाधड़ी अलर्ट (Fraud Alerts)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          {FRAUD_ALERTS.map((alert) => (
            <div 
              key={alert.id} 
              onClick={() => handleFraudClick(alert.bank, alert.type)}
              className="p-5 rounded-2xl bg-destructive/5 border border-destructive/10 flex justify-between items-center group hover:bg-destructive/20 transition-all cursor-pointer"
            >
              <div className="space-y-1">
                <p className="font-black text-primary text-lg tracking-tight">{alert.bank}</p>
                <p className="text-xs text-muted-foreground font-bold">{alert.type}</p>
              </div>
              <div className="text-right">
                <p className="font-black text-destructive text-lg">{alert.amount}</p>
                <Badge variant="outline" className="text-[9px] font-black uppercase tracking-[0.2em] border-destructive/30 text-destructive">{alert.status}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Village Tracker */}
      <Card className="bg-card/40 border-white/5 shadow-2xl rounded-3xl backdrop-blur-xl overflow-hidden">
        <CardHeader className="border-b border-white/5 bg-accent/5">
          <CardTitle className="text-xl font-black flex items-center gap-3">
            <Home className="h-7 w-7 text-accent glow-text" />
            शाखा रहित गांव ट्रैकर (Village Tracker)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          {VILLAGE_TRACKER.map((item, i) => (
            <div 
              key={i} 
              onClick={() => handleVillageClick(item.district)}
              className="p-5 rounded-2xl bg-accent/5 border border-accent/10 flex justify-between items-center group hover:bg-accent/20 transition-all cursor-pointer"
            >
              <div className="space-y-1">
                <p className="font-black text-lg tracking-tight group-hover:text-accent transition-colors">{item.district}, {item.state}</p>
                <p className="text-xs text-muted-foreground font-bold">{item.villages} गाँव बिना शाखा के</p>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-accent animate-bounce" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">{item.status}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
