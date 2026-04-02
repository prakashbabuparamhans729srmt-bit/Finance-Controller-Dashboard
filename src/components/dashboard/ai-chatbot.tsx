
"use client"

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageSquare, X, Send, Mic, MicOff, Bot, User, Sparkles, Loader2, Maximize2, Minimize2 } from 'lucide-react';
import { chatWithAssistant } from '@/ai/flows/assistant-flow';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from '@/hooks/use-translation';

export function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    {role: 'bot', text: 'नमस्ते! मैं वित्त सहायक (Vitt Sahayak) हूँ। मैं बैंकिंग डेटा, NPA ट्रैकिंग और RBI नीतियों को समझने में आपकी मदद कर सकता हूँ। आप मुझसे बोलकर भी पूछ सकते हैं!'}
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const { toast } = useToast();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text: messageText }]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await chatWithAssistant({ 
        query: messageText,
        context: "The user is on the main banking dashboard. They can ask about: Total Deposits (₹234.6L Cr), NPA Rate (8.2%), Banks like SBI/PNB, RBI rates (Repo 6.5%), and Fraud alerts."
      });
      setMessages(prev => [...prev, { role: 'bot', text: response.response }]);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'सिस्टम त्रुटि',
        description: 'सहायक से जुड़ने में समस्या हुई। कृपया पुनः प्रयास करें।',
      });
    } finally {
      setIsTyping(false);
    }
  };

  const toggleListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({
        title: "क्षमा करें",
        description: "आपका ब्राउज़र वॉयस इनपुट का समर्थन नहीं करता है।",
      });
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'hi-IN'; // Default to Hindi, can be dynamic
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      toast({ title: "वॉयस टाइपिंग सक्रिय", description: "कृपया बोलें..." });
    };
    
    recognition.onend = () => setIsListening(false);
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      if (event.results[0].isFinal) {
        // Option to auto-send or just let them review
        // handleSend(transcript); 
      }
    };
    
    recognition.onerror = (event: any) => {
      console.error(event.error);
      setIsListening(false);
    };
    
    recognition.start();
  };

  return (
    <div className={`fixed bottom-6 right-6 z-[100] transition-all duration-500 ${isOpen ? 'scale-100 opacity-100' : 'scale-90'}`}>
      {isOpen ? (
        <Card className={`${isExpanded ? 'w-[500px] h-[700px]' : 'w-[380px] h-[580px]'} shadow-[0_0_50px_rgba(7,241,214,0.3)] border-[#07F1D6]/30 bg-[#14181B]/95 backdrop-blur-2xl rounded-[2rem] overflow-hidden flex flex-col animate-in slide-in-from-bottom-8 duration-500 transition-all`}>
          <CardHeader className="bg-[#07F1D6] p-5 flex flex-row items-center justify-between shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            <div className="flex items-center gap-4 relative z-10">
              <div className="bg-[#070707] p-2.5 rounded-2xl border border-white/10 shadow-xl animate-pulse">
                <Bot className="h-6 w-6 text-[#07F1D6]" />
              </div>
              <div>
                <CardTitle className="text-[#070707] text-xl font-black tracking-tight">वित्त सहायक</CardTitle>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#070707] animate-pulse" />
                  <p className="text-[#070707]/60 text-[9px] uppercase font-black tracking-[0.2em]">AI Banking Assistant v4.0</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 relative z-10">
              <Button variant="ghost" size="icon" onClick={() => setIsExpanded(!isExpanded)} className="text-[#070707] hover:bg-black/10 rounded-full h-8 w-8">
                {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-[#070707] hover:bg-black/10 rounded-full h-8 w-8">
                <X className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="flex-1 p-5 overflow-hidden bg-gradient-to-b from-[#070707]/40 to-transparent">
            <ScrollArea className="h-full pr-4 custom-scrollbar">
              <div className="space-y-6">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                    <div className={`max-w-[88%] p-4 rounded-3xl text-sm shadow-xl ${
                      msg.role === 'user' 
                      ? 'bg-[#07F1D6] text-[#070707] rounded-tr-none glow-primary' 
                      : 'bg-[#161C21] border border-white/10 text-white rounded-tl-none backdrop-blur-md'
                    }`}>
                      <div className="flex items-center gap-2 mb-2 opacity-60">
                        {msg.role === 'bot' ? <Sparkles className="h-3 w-3 text-[#07F1D6]" /> : <User className="h-3 w-3" />}
                        <span className="text-[9px] font-black uppercase tracking-widest">
                          {msg.role === 'bot' ? 'Vitt Sahayak' : 'You'}
                        </span>
                      </div>
                      <p className="font-bold leading-relaxed tracking-tight">{msg.text}</p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start animate-pulse">
                    <div className="bg-[#161C21] p-4 rounded-3xl rounded-tl-none border border-white/10">
                      <div className="flex gap-1">
                        <div className="h-2 w-2 bg-[#07F1D6] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="h-2 w-2 bg-[#07F1D6] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="h-2 w-2 bg-[#07F1D6] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>
          </CardContent>

          <CardFooter className="p-5 bg-black/40 border-t border-white/5 gap-3">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={toggleListening}
              className={`rounded-2xl h-14 w-14 border-white/10 transition-all shadow-xl ${isListening ? 'bg-red-500/20 text-red-500 animate-pulse border-red-500/50' : 'bg-black/40 text-[#07F1D6] hover:bg-[#07F1D6]/20'}`}
            >
              {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
            </Button>
            <div className="relative flex-1 group">
              <Input 
                placeholder="पूछें (Ask anything)..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="bg-black/60 border-white/10 h-14 rounded-2xl pr-14 focus:ring-[#07F1D6]/50 text-white font-bold placeholder:opacity-30 transition-all group-focus-within:border-[#07F1D6]/50"
              />
              <Button 
                size="icon" 
                variant="ghost" 
                onClick={() => handleSend()}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#07F1D6] hover:bg-[#07F1D6]/20 rounded-xl h-10 w-10 transition-all active:scale-90"
              >
                <Send className="h-6 w-6" />
              </Button>
            </div>
          </CardFooter>
        </Card>
      ) : (
        <Button 
          onClick={() => setIsOpen(true)}
          className="h-20 w-20 rounded-full bg-[#07F1D6] shadow-[0_0_40px_rgba(7,241,214,0.6)] hover:scale-110 active:scale-95 transition-all border-4 border-[#070707] group p-0 overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse group-hover:bg-white/40 transition-colors" />
          <MessageSquare className="h-10 w-10 text-[#070707] relative z-10" />
          <div className="absolute top-1 right-1 h-4 w-4 bg-red-500 border-2 border-[#070707] rounded-full z-20 animate-bounce" />
        </Button>
      )}
    </div>
  );
}
