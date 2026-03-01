"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { FileEdit, Send, Plus, Target, ShieldAlert } from "lucide-react";
import { useState } from "react";

export function DataEntryForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "डेटा जमा किया गया",
        description: "बैंक विवरण सफलतापूर्वक अपडेट कर दिया गया है।",
      });
    }, 1000);
  };

  return (
    <Card className="bg-card/40 border-white/10 shadow-2xl rounded-3xl backdrop-blur-xl overflow-hidden">
      <CardHeader className="pb-8 bg-white/5 border-b border-white/5">
        <CardTitle className="text-2xl font-black flex items-center gap-3">
          <FileEdit className="h-8 w-8 text-primary glow-text" />
          📝 बैंक डेटा एंट्री फॉर्म (Data Entry Form)
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">बैंक चुनें (Select Bank)</Label>
            <Select>
              <SelectTrigger className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all">
                <SelectValue placeholder="मौजूदा बैंक चुनें" />
              </SelectTrigger>
              <SelectContent className="bg-card border-white/10">
                <SelectItem value="sbi">SBI</SelectItem>
                <SelectItem value="pnb">PNB</SelectItem>
                <SelectItem value="hdfc">HDFC Bank</SelectItem>
                <SelectItem value="bob">Bank of Baroda</SelectItem>
                <SelectItem value="new">-- नया बैंक जोड़ें (Add New Bank) --</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">बैंक का नाम (नया)</Label>
            <Input placeholder="बैंक का नाम दर्ज करें" className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all" />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">कुल जमा (₹ करोड़)</Label>
            <Input placeholder="0.00" type="number" className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all" />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">कुल ऋण (₹ करोड़)</Label>
            <Input placeholder="0.00" type="number" className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all" />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">NPA राशि (₹ करोड़)</Label>
            <Input placeholder="0.00" type="number" className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all" />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">शाखाओं की संख्या</Label>
            <Input placeholder="0" type="number" className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all" />
          </div>
          <div className="space-y-3 lg:col-span-1">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">मुख्यालय (Headquarters)</Label>
            <Input placeholder="शहर का नाम" className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all" />
          </div>

          <div className="lg:col-span-3 flex flex-col sm:flex-row justify-between items-center gap-6 pt-6 border-t border-white/5 mt-4">
            <div className="flex flex-wrap gap-4">
               <Button 
                variant="outline" 
                type="button" 
                onClick={() => toast({ title: "बेंचमार्क सेटिंग", description: "नया वित्तीय बेंचमार्क सेट करने का विंडो खोल रहा है..." })}
                className="h-12 border-white/10 rounded-xl gap-2 hover:bg-primary/10 hover:text-primary transition-all font-bold"
               >
                 <Target className="h-4 w-4" /> नया बेंचमार्क
               </Button>
               <Button 
                variant="outline" 
                type="button" 
                onClick={() => toast({ title: "NPA थ्रेसहोल्ड", description: "NPA अलर्ट थ्रेसहोल्ड कॉन्फ़िगर करें..." })}
                className="h-12 border-white/10 rounded-xl gap-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 transition-all font-bold"
               >
                 <ShieldAlert className="h-4 w-4" /> NPA थ्रेसहोल्ड
               </Button>
            </div>
            <Button 
              disabled={isSubmitting}
              className="h-16 px-12 rounded-2xl gap-3 bg-primary text-primary-foreground font-black hover:scale-105 transition-all shadow-[0_0_30px_rgba(7,241,214,0.4)] group"
            >
              <Send className={`h-5 w-5 ${isSubmitting ? 'animate-ping' : 'group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform'}`} />
              {isSubmitting ? 'प्रक्रिया में...' : 'डेटा सबमिट करें (Submit)'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}