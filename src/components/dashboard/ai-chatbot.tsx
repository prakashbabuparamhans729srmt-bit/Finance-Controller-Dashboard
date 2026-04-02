
"use client"

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageSquare, X, Send, Mic, MicOff, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { chatWithAssistant } from '@/ai/flows/assistant-flow';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from '@/hooks/use-translation';

export function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    {role: 'bot', text: 'नमस्ते! मैं वित्त सहायक (Vitt Sahayak) हूँ। मैं आपकी कैसे मदद कर सकता हूँ?'}
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const { toast } = useToast();
  const { t } = useTranslation();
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
        context: "The user is asking about the 'Vitt Niyantrak' banking dashboard which includes NPA tracking, RBI stats, bank data entry, and fraud alerts."
      });
      setMessages(prev => [...prev, { role: 'bot', text: response.response }]);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'त्रुटि',
        description: 'सहायक से जुड़ने में समस्या हुई।',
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
    recognition.lang = 'hi-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      handleSend(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    
    recognition.start();
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <Card className="w-[380px] h-[550px] shadow-2xl border-[#07F1D6]/20 bg-[#14181B]/95 backdrop-blur-xl rounded-3xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-4 duration-300">
          <CardHeader className="bg-[#07F1D6] p-4 flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl border border-white/30">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-[#070707] text-lg font-black">वित्त सहायक</CardTitle>
                <p className="text-[#070707]/70 text-[10px] uppercase font-bold tracking-widest">AI Banking Assistant</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-[#070707] hover:bg-black/10 rounded-full">
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          
          <CardContent className="flex-1 p-4 overflow-hidden bg-[#070707]/20">
            <ScrollArea className="h-full pr-4">
              <div className="space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                      msg.role === 'user' 
                      ? 'bg-[#07F1D6] text-[#070707] rounded-tr-none shadow-lg' 
                      : 'bg-[#161C21] border border-white/5 text-white rounded-tl-none'
                    }`}>
                      <div className="flex items-center gap-2 mb-1">
                        {msg.role === 'bot' ? <Sparkles className="h-3 w-3 text-[#07F1D6]" /> : <User className="h-3 w-3" />}
                        <span className="text-[9px] font-black uppercase opacity-50">
                          {msg.role === 'bot' ? 'Vitt Sahayak' : 'You'}
                        </span>
                      </div>
                      <p className="font-medium leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-[#161C21] p-4 rounded-2xl rounded-tl-none border border-white/5">
                      <Loader2 className="h-4 w-4 animate-spin text-[#07F1D6]" />
                    </div>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>
          </CardContent>

          <CardFooter className="p-4 bg-black/40 border-t border-white/5 gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={toggleListening}
              className={`rounded-xl h-12 w-12 border-white/10 transition-all ${isListening ? 'bg-red-500/20 text-red-500 animate-pulse border-red-500/50' : 'bg-black/20 text-[#07F1D6] hover:bg-[#07F1D6]/10'}`}
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </Button>
            <div className="relative flex-1">
              <Input 
                placeholder="पूछें (Ask anything)..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="bg-black/60 border-white/10 h-12 rounded-xl pr-10 focus:ring-[#07F1D6]/50 text-white"
              />
              <Button 
                size="icon" 
                variant="ghost" 
                onClick={() => handleSend()}
                className="absolute right-1 top-1/2 -translate-y-1/2 text-[#07F1D6] hover:bg-[#07F1D6]/10 rounded-lg h-10 w-10"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </CardFooter>
        </Card>
      ) : (
        <Button 
          onClick={() => setIsOpen(true)}
          className="h-16 w-16 rounded-full bg-[#07F1D6] shadow-[0_0_30px_rgba(7,241,214,0.6)] hover:scale-110 transition-all border-4 border-[#070707] group p-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse group-hover:bg-white/40 transition-colors" />
          <MessageSquare className="h-8 w-8 text-[#070707] relative z-10" />
        </Button>
      )}
    </div>
  );
}
