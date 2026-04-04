"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { FileEdit, Send, Target, ShieldAlert, Loader2 } from "lucide-react";
import { useState } from "react";
import { useFirestore } from "@/firebase";
import { collection } from "firebase/firestore";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";

export function DataEntryForm() {
  const { toast } = useToast();
  const db = useFirestore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedBank, setSelectedBank] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    deposits: "",
    loans: "",
    npaAmount: "",
    branches: "",
    headquarters: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const bankRef = collection(db, 'banks');
    const newBankData = {
      id: crypto.randomUUID(),
      name: formData.name || selectedBank,
      totalDepositsAmount: Number(formData.deposits),
      totalLoansAmount: Number(formData.loans),
      npaAmount: Number(formData.npaAmount),
      numberOfBranches: Number(formData.branches),
      headquarters: formData.headquarters,
      bankGroupId: "public_sector", // Default
      lastUpdatedDate: new Date().toISOString()
    };

    addDocumentNonBlocking(bankRef, newBankData);

    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "डेटा सफलतापूर्वक अपडेट",
        description: `${newBankData.name} का नया वित्तीय विवरण सिस्टम में दर्ज कर लिया गया है।`,
      });
      setFormData({ name: "", deposits: "", loans: "", npaAmount: "", branches: "", headquarters: "" });
    }, 1000);
  };

  const handleBenchmarkClick = () => {
    toast({
      title: "बेंचमार्क कॉन्फ़िगरेशन",
      description: "नया वित्तीय बेंचमार्क सेट करने के लिए एडमिन पैनल सक्रिय किया जा रहा है...",
    });
  };

  const handleThresholdClick = () => {
    toast({
      variant: "destructive",
      title: "NPA अलर्ट सेटिंग",
      description: "NPA थ्रेसहोल्ड को बदलने के लिए सुरक्षा अनुमति की आवश्यकता है।",
    });
  };

  return (
    <Card className="bg-card/40 border-white/10 shadow-2xl rounded-3xl backdrop-blur-xl overflow-hidden">
      <CardHeader className="pb-8 bg-white/5 border-b border-white/5">
        <CardTitle className="text-2xl font-black flex items-center gap-3">
          <FileEdit className="h-8 w-8 text-primary glow-text animate-pulse" />
          📝 बैंक डेटा एंट्री फॉर्म (Data Entry Form)
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">बैंक चुनें (Select Bank)</Label>
            <Select onValueChange={setSelectedBank}>
              <SelectTrigger className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all hover:bg-white/5">
                <SelectValue placeholder="मौजूदा बैंक चुनें" />
              </SelectTrigger>
              <SelectContent className="bg-card border-white/10">
                <SelectItem value="SBI">SBI</SelectItem>
                <SelectItem value="PNB">PNB</SelectItem>
                <SelectItem value="HDFC">HDFC Bank</SelectItem>
                <SelectItem value="BOB">Bank of Baroda</SelectItem>
                <SelectItem value="New Bank">-- नया बैंक जोड़ें (Add New) --</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">बैंक का नाम (नया)</Label>
            <Input 
              placeholder="बैंक का नाम दर्ज करें" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all" 
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">कुल जमा (₹ करोड़)</Label>
            <Input 
              placeholder="0.00" 
              type="number" 
              value={formData.deposits}
              onChange={(e) => setFormData({...formData, deposits: e.target.value})}
              className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all" 
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">कुल ऋण (₹ करोड़)</Label>
            <Input 
              placeholder="0.00" 
              type="number" 
              value={formData.loans}
              onChange={(e) => setFormData({...formData, loans: e.target.value})}
              className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all" 
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">NPA राशि (₹ करोड़)</Label>
            <Input 
              placeholder="0.00" 
              type="number" 
              value={formData.npaAmount}
              onChange={(e) => setFormData({...formData, npaAmount: e.target.value})}
              className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all" 
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">शाखाओं की संख्या</Label>
            <Input 
              placeholder="0" 
              type="number" 
              value={formData.branches}
              onChange={(e) => setFormData({...formData, branches: e.target.value})}
              className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all" 
            />
          </div>
          <div className="space-y-3 lg:col-span-1">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/70">मुख्यालय (Headquarters)</Label>
            <Input 
              placeholder="शहर का नाम" 
              value={formData.headquarters}
              onChange={(e) => setFormData({...formData, headquarters: e.target.value})}
              className="bg-black/40 border-white/10 h-14 rounded-2xl focus:ring-primary/50 transition-all" 
            />
          </div>

          <div className="lg:col-span-3 flex flex-col sm:flex-row justify-between items-center gap-6 pt-6 border-t border-white/5 mt-4">
            <div className="flex flex-wrap gap-4">
               <Button 
                variant="outline" 
                type="button" 
                onClick={handleBenchmarkClick}
                className="h-12 border-white/10 rounded-xl gap-2 hover:bg-primary/10 hover:text-primary transition-all font-bold"
               >
                 <Target className="h-4 w-4" /> नया बेंचमार्क
               </Button>
               <Button 
                variant="outline" 
                type="button" 
                onClick={handleThresholdClick}
                className="h-12 border-white/10 rounded-xl gap-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 transition-all font-bold"
               >
                 <ShieldAlert className="h-4 w-4" /> NPA थ्रेसहोल्ड
               </Button>
            </div>
            <Button 
              type="submit"
              disabled={isSubmitting}
              className="h-16 px-12 rounded-2xl gap-3 bg-primary text-primary-foreground font-black hover:scale-105 transition-all shadow-[0_0_30px_rgba(7,241,214,0.4)] group"
            >
              {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              {isSubmitting ? 'डेटा स्टोर किया जा रहा है...' : 'डेटा सबमिट करें (Submit)'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}