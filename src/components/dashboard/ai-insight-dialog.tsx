"use client"

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, AlertCircle, CheckCircle2 } from "lucide-react";
import { generateFinancialInsights, type FinancialInsightOutput } from "@/ai/flows/ai-powered-financial-insights";
import { Separator } from "@/components/ui/separator";

interface AiInsightDialogProps {
  bank: any;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AiInsightDialog({ bank, isOpen, onOpenChange }: AiInsightDialogProps) {
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<FinancialInsightOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchInsight = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateFinancialInsights({
        bankName: bank.name,
        npaRate: bank.npaRate,
        alertReason: bank.npaRate > 10 ? "NPA rate exceeds threshold" : "Performance review requested",
        additionalData: `Deposits: ${bank.deposits} Cr, Loans: ${bank.loans} Cr, Branches: ${bank.branches}`
      });
      setInsight(result);
    } catch (err) {
      console.error(err);
      setError("AI विश्लेषण प्राप्त करने में विफल।");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchInsight();
    }
  }, [isOpen, bank]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Sparkles className="h-5 w-5 text-accent" />
            AI वित्तीय विश्लेषण: {bank.name}
          </DialogTitle>
          <DialogDescription>
            {bank.name} के वित्तीय स्वास्थ्य और जोखिमों का एआई-आधारित विश्लेषण
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
              <p className="text-muted-foreground animate-pulse">डेटा का विश्लेषण किया जा रहा है...</p>
            </div>
          ) : error ? (
            <div className="bg-destructive/10 text-destructive p-4 rounded-lg flex items-center gap-3">
              <AlertCircle className="h-5 w-5" />
              <p>{error}</p>
            </div>
          ) : insight ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <section>
                <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-2">सारांश (Summary)</h4>
                <div className="bg-muted/50 p-4 rounded-lg border-l-4 border-accent">
                  <p className="text-sm leading-relaxed">{insight.summary}</p>
                </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section>
                  <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-orange-500" />
                    संभावित कारण (Causes)
                  </h4>
                  <ul className="space-y-2">
                    {insight.potentialCauses.map((cause, i) => (
                      <li key={i} className="text-sm flex gap-2">
                        <span className="text-muted-foreground">•</span>
                        {cause}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    सुझाव (Recommendations)
                  </h4>
                  <ul className="space-y-2">
                    {insight.recommendations.map((rec, i) => (
                      <li key={i} className="text-sm flex gap-2">
                        <span className="text-muted-foreground font-bold">{i + 1}.</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          ) : null}
        </div>

        <DialogFooter className="border-t pt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>बंद करें</Button>
          {!loading && <Button onClick={fetchInsight}>पुनः विश्लेषण करें</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
