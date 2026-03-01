
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { FileEdit, Send, Plus } from "lucide-react";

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
            <Label className="text-xs font-black uppercase tracking-widest opacity-70">बैंक चुनें (Select Bank)</Label>
            <Select>
              <SelectTrigger className="bg-black/20 border-white/10 h-12 rounded-xl">
                <SelectValue placeholder="मौजूदा बैंक चुनें" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sbi">SBI</SelectItem>
                <SelectItem value="pnb">PNB</SelectItem>
                <SelectItem value="hdfc">HDFC Bank</SelectItem>
                <SelectItem value="bob">Bank of Baroda</SelectItem>
                <SelectItem value="new">-- नया बैंक जोड़ें (Add New Bank) --</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-black uppercase tracking-widest opacity-70">बैंक का नाम (यदि नया है)</Label>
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
            <Label className="text-xs font-black uppercase tracking-widest opacity-70">मुख्यालय (Headquarters)</Label>
            <Input placeholder="शहर का नाम" className="bg-black/20 border-white/10 h-12 rounded-xl" />
          </div>
          <div className="lg:col-span-3 flex justify-between items-center pt-4">
            <div className="flex gap-4">
               <Button variant="outline" type="button" className="h-12 border-white/5 rounded-xl gap-2 hover:bg-primary/10">
                 <Plus className="h-4 w-4" /> नया बेंचमार्क सेट करें
               </Button>
               <Button variant="outline" type="button" className="h-12 border-white/5 rounded-xl gap-2 hover:bg-primary/10">
                 <Plus className="h-4 w-4" /> NPA थ्रेसहोल्ड
               </Button>
            </div>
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
