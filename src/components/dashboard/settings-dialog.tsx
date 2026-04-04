
"use client"

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Monitor, Moon, Sun, ShieldCheck, Bell, Languages, Cog } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SettingsDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SettingsDialog({ isOpen, onOpenChange }: SettingsDialogProps) {
  const { toast } = useToast();
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('dark');

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (newTheme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.classList.toggle('dark', prefersDark);
    }
    toast({
      title: "थीम अपडेट",
      description: `${newTheme} मोड सक्रिय किया गया।`,
    });
  };

  const handleSave = () => {
    toast({
      title: "सेटिंग्स अपडेट की गईं",
      description: "A to Z Esh कॉन्फ़िगरेशन सफलतापूर्वक सहेज लिया गया है।",
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-[#14181B]/95 backdrop-blur-2xl border-white/10 rounded-[2.5rem] text-white overflow-hidden shadow-[0_0_60px_rgba(7,241,214,0.2)] animate-in zoom-in-95 duration-300">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#07F1D6] to-transparent opacity-60" />
        
        <DialogHeader className="pt-8 px-6">
          <DialogTitle className="text-2xl font-black flex items-center gap-4">
            <div className="p-3 bg-[#07F1D6]/15 rounded-2xl border border-[#07F1D6]/30 shadow-[0_0_15px_rgba(7,241,214,0.2)]">
              <Cog className="h-6 w-6 text-[#07F1D6] animate-spin-slow" />
            </div>
            सिस्टम सेटिंग्स (Settings)
          </DialogTitle>
          <DialogDescription className="font-bold text-muted-foreground/50 uppercase text-[10px] tracking-[0.25em] pl-16">
            A to Z Esh DASHBOARD PROTOCOL
          </DialogDescription>
        </DialogHeader>

        <div className="py-8 space-y-8 px-6">
          <section className="space-y-5">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#07F1D6]/80 flex items-center gap-3">
              <Sun className="h-3 w-3" /> अपीयरेंस (Appearance)
            </h4>
            <div className="grid grid-cols-3 gap-4">
              {(['light', 'dark', 'system'] as const).map((mode) => (
                <Button 
                  key={mode}
                  variant={theme === mode ? 'default' : 'outline'} 
                  onClick={() => handleThemeChange(mode)}
                  className={`flex-col h-24 gap-2 rounded-3xl border-white/5 transition-all duration-500 hover:scale-105 ${
                    theme === mode 
                    ? 'bg-[#07F1D6] text-[#070707] shadow-[0_0_20px_rgba(7,241,214,0.4)] border-transparent' 
                    : 'bg-black/40 hover:bg-[#07F1D6]/15 hover:border-[#07F1D6]/40'
                  }`}
                >
                  {mode === 'light' && <Sun className="h-6 w-6" />}
                  {mode === 'dark' && <Moon className="h-6 w-6" />}
                  {mode === 'system' && <Monitor className="h-6 w-6" />}
                  <span className="text-[10px] font-black uppercase tracking-widest">{mode}</span>
                </Button>
              ))}
            </div>
          </section>

          <Separator className="bg-white/10" />

          <section className="space-y-6">
            <div className="flex items-center justify-between group cursor-pointer">
              <div className="space-y-1">
                <Label className="text-sm font-black tracking-tight group-hover:text-[#07F1D6] transition-colors">स्मार्ट सूचनाएं (Smart Alerts)</Label>
                <p className="text-[9px] text-muted-foreground uppercase font-black tracking-[0.2em] opacity-50">NPA थ्रेसहोल्ड एवं सुरक्षा अलर्ट</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-[#07F1D6]" />
            </div>
            
            <div className="flex items-center justify-between group cursor-pointer">
              <div className="space-y-1">
                <Label className="text-sm font-black tracking-tight group-hover:text-[#07F1D6] transition-colors">एआई वित्त सहायक (Vitt Sahayak)</Label>
                <p className="text-[9px] text-muted-foreground uppercase font-black tracking-[0.2em] opacity-50">वॉयस कमांड और प्रेडिक्टिव एनालिसिस</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-[#07F1D6]" />
            </div>

            <div className="flex items-center justify-between group cursor-pointer">
              <div className="space-y-1">
                <Label className="text-sm font-black tracking-tight group-hover:text-[#07F1D6] transition-colors">उच्च सुरक्षा मोड (Secure Mode)</Label>
                <p className="text-[9px] text-muted-foreground uppercase font-black tracking-[0.2em] opacity-50">एन्क्रिप्टेड डेटा चैनल और बायोमेट्रिक्स</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-[#07F1D6]" />
            </div>
          </section>
        </div>

        <div className="flex gap-4 p-6 bg-black/20">
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="flex-1 rounded-2xl h-14 font-black uppercase text-[10px] tracking-widest hover:bg-white/10 transition-all">रद्द करें</Button>
          <Button onClick={handleSave} className="flex-1 rounded-2xl h-14 bg-[#07F1D6] text-[#070707] font-black text-xs uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(7,241,214,0.3)] hover:scale-[1.03] active:scale-95 transition-all">
            प्रोटोकॉल सहेजें
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
