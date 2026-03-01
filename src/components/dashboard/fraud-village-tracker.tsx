
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FRAUD_ALERTS, VILLAGE_TRACKER } from "@/app/lib/mock-data";
import { ShieldAlert, Home, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function FraudVillageTracker() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Fraud Alerts */}
      <Card className="bg-card/50 border-white/5 shadow-2xl rounded-3xl">
        <CardHeader>
          <CardTitle className="text-xl font-black flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-destructive" />
            धोखाधड़ी अलर्ट (Fraud Alerts)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {FRAUD_ALERTS.map((alert) => (
            <div key={alert.id} className="p-4 rounded-2xl bg-destructive/5 border border-destructive/10 flex justify-between items-center group hover:bg-destructive/10 transition-colors">
              <div className="space-y-1">
                <p className="font-black text-primary">{alert.bank}</p>
                <p className="text-xs text-muted-foreground">{alert.type}</p>
              </div>
              <div className="text-right">
                <p className="font-black text-destructive">{alert.amount}</p>
                <Badge variant="outline" className="text-[8px] uppercase tracking-tighter border-destructive/20 text-destructive">{alert.status}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Village Tracker */}
      <Card className="bg-card/50 border-white/5 shadow-2xl rounded-3xl">
        <CardHeader>
          <CardTitle className="text-xl font-black flex items-center gap-3">
            <Home className="h-6 w-6 text-accent" />
            शाखा रहित गांव ट्रैकर (Village Tracker)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {VILLAGE_TRACKER.map((item, i) => (
            <div key={i} className="p-4 rounded-2xl bg-accent/5 border border-accent/10 flex justify-between items-center hover:bg-accent/10 transition-colors">
              <div className="space-y-1">
                <p className="font-black">{item.district}, {item.state}</p>
                <p className="text-xs text-muted-foreground">{item.villages} गाँव बिना शाखा के</p>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-accent" />
                <span className="text-[10px] font-black uppercase tracking-widest text-accent">{item.status}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
