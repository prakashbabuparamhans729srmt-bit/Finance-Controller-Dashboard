"use client"

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, FileText, AlertCircle } from "lucide-react";
import { summarizeRbiCircular } from "@/ai/flows/rbi-circular-summarization";
import { ScrollArea } from "@/components/ui/scroll-area";

interface RbiCircularSummarizerDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RbiCircularSummarizerDialog({ isOpen, onOpenChange }: RbiCircularSummarizerDialogProps) {
  const [inputText, setInputText] = useState('');
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSummarize = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const result = await summarizeRbiCircular({ circularText: inputText });
      setSummary(result);
    } catch (err) {
      setError("सारांश तैयार करने में विफल। कृपया फिर से प्रयास करें।");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setInputText('');
    setSummary(null);
    setError(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      onOpenChange(open);
      if (!open) reset();
    }}>
      <DialogContent className="max-w-3xl bg-[#14181B]/95 backdrop-blur-2xl border-white/10 rounded-[2rem] text-white overflow-hidden shadow-[0_0_60px_rgba(7,241,214,0.2)]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-2xl font-black">
            <div className="p-2 bg-[#07F1D6]/15 rounded-xl border border-[#07F1D6]/30">
              <FileText className="h-6 w-6 text-[#07F1D6]" />
            </div>
            RBI सर्कुलर सारांश (AI)
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-bold uppercase text-[10px] tracking-widest opacity-60">
            A TO Z ESH AI SUMMARIZATION PROTOCOL
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 space-y-6">
          {!summary ? (
            <div className="space-y-4">
              <p className="text-sm font-bold text-primary/70">सर्कुलर का टेक्स्ट यहां पेस्ट करें:</p>
              <Textarea 
                placeholder="RBI सर्कुलर की सामग्री यहां डालें..." 
                className="min-h-[200px] bg-black/40 border-white/10 rounded-2xl focus:ring-[#07F1D6]/50 text-white font-medium"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <Button 
                disabled={loading || !inputText.trim()} 
                onClick={handleSummarize}
                className="w-full h-14 bg-[#07F1D6] text-[#070707] font-black rounded-2xl shadow-lg hover:scale-[1.02] transition-all"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <Sparkles className="h-5 w-5 mr-2" />}
                सारांश तैयार करें (Analyze with AI)
              </Button>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#07F1D6]">AI द्वारा तैयार सारांश:</p>
              <ScrollArea className="h-[300px] w-full bg-white/5 p-6 rounded-2xl border border-white/10">
                <p className="text-sm leading-relaxed font-bold tracking-tight text-white/90">
                  {summary}
                </p>
              </ScrollArea>
              <Button 
                variant="outline" 
                onClick={() => setSummary(null)}
                className="w-full h-12 border-white/10 rounded-xl font-bold hover:bg-white/5"
              >
                नया सर्कुलर सारांशित करें
              </Button>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-sm font-bold">
              <AlertCircle className="h-5 w-5" />
              {error}
            </div>
          )}
        </div>

        <DialogFooter className="bg-black/20 p-4 -mx-6 -mb-6 mt-4 border-t border-white/5">
          <Button variant="ghost" onClick={() => onOpenChange(false)} className="rounded-xl h-12 font-black uppercase text-[10px] tracking-widest">बंद करें</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
