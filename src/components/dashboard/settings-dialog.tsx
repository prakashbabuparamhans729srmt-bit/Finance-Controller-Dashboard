
"use client"

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Monitor, Moon, Sun, Shield, Bell, Languages } from "lucide-react";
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
      description: "आपके बदलाव सफलतापूर्वक सहेज लिए गए हैं।",
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-[#14181B]/95 backdrop-blur-2xl border-white/10 rounded-3xl text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black flex items-center gap-3">
            <div className="p-2 bg-[#07F1D6]/10 rounded-xl">
              <Shield className="h-6 w-6 text-[#07F1D6]" />
            </div>
            सेटिंग्स (Settings)
          </DialogTitle>
          <DialogDescription className="font-bold text-muted-foreground/60">
            अपने डैशबोर्ड अनुभव को अनुकूलित करें
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 space-y-8">
          <section className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#07F1D6]/70">डिस्प्ले मोड (Display Mode)</h4>
            <div className="grid grid-cols-3 gap-3">
              <Button 
                variant={theme === 'light' ? 'default' : 'outline'} 
                onClick={() => handleThemeChange('light')}
                className={`flex-col h-20 gap-2 rounded-2xl border-white/5 ${theme === 'light' ? 'bg-[#07F1D6] text-[#070707]' : 'bg-black/20 hover:text-[#07F1D6]'}`}
              >
                <Sun className="h-5 w-5" />
                <span className="text-xs">Light</span>
              </Button>
              <Button 
                variant={theme === 'dark' ? 'default' : 'outline'} 
                onClick={() => handleThemeChange('dark')}
                className={`flex-col h-20 gap-2 rounded-2xl border-white/5 ${theme === 'dark' ? 'bg-[#07F1D6] text-[#070707]' : 'bg-black/20 hover:text-[#07F1D6]'}`}
              >
                <Moon className="h-5 w-5" />
                <span className="text-xs">Dark</span>
              </Button>
              <Button 
                variant={theme === 'system' ? 'default' : 'outline'} 
                onClick={() => handleThemeChange('system')}
                className={`flex-col h-20 gap-2 rounded-2xl border-white/5 ${theme === 'system' ? 'bg-[#07F1D6] text-[#070707]' : 'bg-black/20 hover:text-[#07F1D6]'}`}
              >
                <Monitor className="h-5 w-5" />
                <span className="text-xs">System</span>
              </Button>
            </div>
          </section>

          <Separator className="bg-white/5" />

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-sm font-black">स्मार्ट सूचनाएं (Smart Notifications)</Label>
                <p className="text-[10px] text-muted-foreground uppercase font-bold">NPA अलर्ट और सुरक्षा अपडेट</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-[#07F1D6]" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-sm font-black">एआई सहायक (AI Assistant)</Label>
                <p className="text-[10px] text-muted-foreground uppercase font-bold">वॉयस कमांड और ऑटो-सजेशन</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-[#07F1D6]" />
            </div>
          </section>
        </div>

        <div className="flex gap-3 mt-4">
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="flex-1 rounded-2xl h-12 font-bold hover:bg-white/5">रद्द करें</Button>
          <Button onClick={handleSave} className="flex-1 rounded-2xl h-12 bg-[#07F1D6] text-[#070707] font-black shadow-[0_0_20px_rgba(7,241,214,0.3)] hover:scale-[1.02] transition-all">सेटिंग्स सहेजें</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
