
"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sparkles, Landmark, ArrowRight, UserCircle2, ShieldCheck, Mail, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleAuth = (e: React.FormEvent, type: 'login' | 'signup') => {
    e.preventDefault();
    setIsLoading(true);
    // Mock authentication logic
    setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem('vitt_visited', 'true');
      toast({
        title: type === 'login' ? "लॉगिन सफल" : "पंजीकरण सफल",
        description: "आपका स्वागत है! डैशबोर्ड पर भेजा जा रहा है...",
      });
      router.push('/');
    }, 1500);
  };

  const handleGuestMode = () => {
    localStorage.setItem('vitt_visited', 'true');
    localStorage.setItem('vitt_guest', 'true');
    toast({
      title: "गेस्ट मोड सक्रिय",
      description: "आप केवल देख सकते हैं। संपादन के लिए लॉगिन आवश्यक है।",
    });
    router.push('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#070707] relative overflow-hidden">
      {/* Background Neon Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#07F1D6]/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#07F1D6]/10 rounded-full blur-[120px] animate-pulse delay-700" />
      
      <div className="relative z-10 w-full max-w-md px-4">
        <div className="flex flex-col items-center mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="w-20 h-20 bg-[#07F1D6]/10 rounded-3xl flex items-center justify-center border border-[#07F1D6]/30 glow-primary mb-4">
            <Landmark className="w-10 h-10 text-[#07F1D6] animate-pulse" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-[#07F1D6]" style={{ textShadow: '0 0 10px rgba(7, 241, 214, 0.6)' }}>वित्त नियंत्रक</h1>
          <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px] mt-2 opacity-60">
            ADVANCED BANKING MONITORING SYSTEM
          </p>
        </div>

        <Card className="border-white/5 bg-[#14181B]/40 backdrop-blur-2xl shadow-2xl rounded-3xl overflow-hidden animate-in zoom-in-95 duration-500">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl font-black text-white">स्वागत है</CardTitle>
            <CardDescription className="font-medium text-muted-foreground/60">
              अपने बैंकिंग पोर्टल तक पहुँचने के लिए लॉगिन करें
            </CardDescription>
          </CardHeader>
          
          <Tabs defaultValue="login" className="w-full">
            <div className="px-6">
              <TabsList className="grid w-full grid-cols-2 bg-black/40 h-12 rounded-2xl p-1">
                <TabsTrigger value="login" className="rounded-xl font-bold data-[state=active]:bg-[#07F1D6] data-[state=active]:text-[#070707] transition-all">लॉगिन</TabsTrigger>
                <TabsTrigger value="signup" className="rounded-xl font-bold data-[state=active]:bg-[#07F1D6] data-[state=active]:text-[#070707] transition-all">साइन अप</TabsTrigger>
              </TabsList>
            </div>

            <CardContent className="pt-6">
              <TabsContent value="login">
                <form onSubmit={(e) => handleAuth(e, 'login')} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-[#07F1D6]/70 ml-1">ईमेल (Email)</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="admin@vitt.com" className="h-14 pl-12 bg-black/40 border-white/10 rounded-2xl focus:ring-[#07F1D6]/50 text-white" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-[#07F1D6]/70 ml-1">पासवर्ड (Password)</Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input type="password" placeholder="••••••••" className="h-14 pl-12 bg-black/40 border-white/10 rounded-2xl focus:ring-[#07F1D6]/50 text-white" required />
                    </div>
                  </div>
                  <Button disabled={isLoading} className="w-full h-14 rounded-2xl bg-[#07F1D6] text-[#070707] font-black text-lg shadow-[0_0_20px_rgba(7,241,214,0.3)] hover:scale-[1.02] transition-all">
                    {isLoading ? "प्रमाणित किया जा रहा है..." : "प्रवेश करें (Login)"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={(e) => handleAuth(e, 'signup')} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-[#07F1D6]/70 ml-1">पूरा नाम (Full Name)</Label>
                    <div className="relative">
                      <UserCircle2 className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="आपका नाम दर्ज करें" className="h-14 pl-12 bg-black/40 border-white/10 rounded-2xl focus:ring-[#07F1D6]/50 text-white" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-[#07F1D6]/70 ml-1">ईमेल (Email)</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="email@example.com" className="h-14 pl-12 bg-black/40 border-white/10 rounded-2xl focus:ring-[#07F1D6]/50 text-white" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-[#07F1D6]/70 ml-1">पासवर्ड (Password)</Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input type="password" placeholder="••••••••" className="h-14 pl-12 bg-black/40 border-white/10 rounded-2xl focus:ring-[#07F1D6]/50 text-white" required />
                    </div>
                  </div>
                  <Button disabled={isLoading} className="w-full h-14 rounded-2xl bg-[#07F1D6] text-[#070707] font-black text-lg shadow-[0_0_20px_rgba(7,241,214,0.3)] hover:scale-[1.02] transition-all">
                    {isLoading ? "अकाउंट बनाया जा रहा है..." : "अकाउंट बनाएं (Sign Up)"}
                  </Button>
                </form>
              </TabsContent>
            </CardContent>
          </Tabs>

          <CardFooter className="flex flex-col space-y-4 pt-2">
            <div className="flex items-center gap-2 text-muted-foreground/40 w-full">
              <div className="h-px bg-white/5 flex-1" />
              <span className="text-[10px] font-black uppercase tracking-widest">या (OR)</span>
              <div className="h-px bg-white/5 flex-1" />
            </div>
            
            <Button 
              variant="outline" 
              onClick={handleGuestMode}
              className="w-full h-14 border-white/10 rounded-2xl gap-2 font-bold hover:bg-white/5 hover:text-[#07F1D6] transition-all text-white"
            >
              <Sparkles className="h-4 w-4 text-[#07F1D6]" />
              गेस्ट मोड में प्रवेश करें (Guest Mode)
            </Button>
          </CardFooter>
        </Card>

        <footer className="mt-8 text-center">
          <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.3em] opacity-30 flex items-center justify-center gap-2">
            <ShieldCheck className="h-3 w-3" />
            उच्च सुरक्षा एन्क्रिप्टेड पोर्टल
          </p>
        </footer>
      </div>
    </div>
  );
}
