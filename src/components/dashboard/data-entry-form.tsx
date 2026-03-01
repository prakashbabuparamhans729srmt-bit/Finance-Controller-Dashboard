"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { FileEdit, Send } from "lucide-react";

export function DataEntryForm() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "डेटा जमा किया गया",
      description: "बैंक विवरण सफलतापूर्वक अपडेट कर दिया गया है।",
    });
  };

  return (
    <Card className="bg-card/50 border-white/5 shadow-2xl rounded-3xl">
      <CardHeader className="pb-6">
        <CardTitle className="text-2xl font-black flex items-center gap-3">
          <FileEdit className="h-7 w-7 text-primary" />
          📝 बैंक डेटा एंट्री फॉर्म (Data Entry Form)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase tracking-widest opacity-70">बैंक का नाम</Label>
            <Input placeholder="बैंक का नाम दर्ज करें" className="bg-black/20 border-white/10 h-12 rounded-xl" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase tracking-widest opacity-70">कुल जमा (करोड़)</Label>
            <Input placeholder="₹0.00" type="number" className="bg-black/20 border-white/10 h-12 rounded-xl" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase tracking-widest opacity-70">कुल ऋण (करोड़)</Label>
            <Input placeholder="₹0.00" type="number" className="bg-black/20 border-white/10 h-12 rounded-xl" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase tracking-widest opacity-70">NPA राशि (करोड़)</Label>
            <Input placeholder="₹0.00" type="number" className="bg-black/20 border-white/10 h-12 rounded-xl" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase tracking-widest opacity-70">शाखाओं की संख्या</Label>
            <Input placeholder="0" type="number" className="bg-black/20 border-white/10 h-12 rounded-xl" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase tracking-widest opacity-70">मुख्यालय</Label>
            <Input placeholder="शहर का नाम" className="bg-black/20 border-white/10 h-12 rounded-xl" />
          </div>
          <div className="lg:col-span-3 flex justify-end pt-4">
            <Button className="h-14 px-10 rounded-2xl gap-3 bg-primary text-primary-foreground font-black hover:scale-105 transition-transform shadow-[0_0_20px_rgba(7,241,214,0.3)]">
              <Send className="h-5 w-5" />
              सबमिट करें (Submit)
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
