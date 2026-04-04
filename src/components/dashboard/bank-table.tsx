"use client"

import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BANK_DETAILS } from "@/app/lib/mock-data";
import { Input } from '@/components/ui/input';
import { Search, Info, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AiInsightDialog } from './ai-insight-dialog';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

export function BankTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBank, setSelectedBank] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const firestore = useFirestore();

  const banksQuery = useMemoFirebase(() => {
    return collection(firestore, 'banks');
  }, [firestore]);

  const { data: dbBanks, isLoading } = useCollection(banksQuery);

  // Merge Firestore data with Mock data for a rich experience
  const displayBanks = dbBanks && dbBanks.length > 0 
    ? [...dbBanks.map(b => ({
        id: b.id,
        name: b.name,
        deposits: b.totalDepositsAmount?.toString() || "0",
        loans: b.totalLoansAmount?.toString() || "0",
        npaAmount: b.npaAmount?.toString() || "0",
        npaRate: b.totalLoansAmount > 0 ? (b.npaAmount / b.totalLoansAmount * 100).toFixed(1) : "0",
        branches: b.numberOfBranches?.toString() || "0",
        status: b.npaAmount / b.totalLoansAmount > 0.1 ? 'critical' : 'healthy'
      })), ...BANK_DETAILS]
    : BANK_DETAILS;

  const filteredBanks = displayBanks.filter(bank => 
    bank.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAiInsight = (bank: any) => {
    setSelectedBank(bank);
    setIsDialogOpen(true);
  };

  return (
    <Card className="shadow-sm border-none overflow-hidden bg-card/40 backdrop-blur-xl">
      <CardHeader className="pb-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          📋 बैंकवार विवरण तालिका (Bank Performance Table)
          {isLoading && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
        </CardTitle>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="बैंक/शाखा खोजें..." 
            className="pl-9 bg-black/40 border-white/10 h-10 text-sm rounded-xl focus:ring-primary/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/5">
              <TableHead className="font-bold text-muted-foreground">बैंक का नाम</TableHead>
              <TableHead className="font-bold text-muted-foreground">कुल जमा (Cr)</TableHead>
              <TableHead className="font-bold text-muted-foreground">कुल ऋण (Cr)</TableHead>
              <TableHead className="font-bold text-muted-foreground">NPA (Cr)</TableHead>
              <TableHead className="font-bold text-muted-foreground">NPA दर (%)</TableHead>
              <TableHead className="font-bold text-muted-foreground">शाखाएं</TableHead>
              <TableHead className="font-bold text-muted-foreground">स्थिति</TableHead>
              <TableHead className="font-bold text-center text-muted-foreground">कार्रवाई</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBanks.map((bank) => (
              <TableRow key={bank.id} className="hover:bg-primary/5 border-white/5 transition-colors group">
                <TableCell className="font-medium group-hover:text-primary">{bank.name}</TableCell>
                <TableCell>{bank.deposits}</TableCell>
                <TableCell>{bank.loans}</TableCell>
                <TableCell>{bank.npaAmount}</TableCell>
                <TableCell className={Number(bank.npaRate) > 10 ? "text-destructive font-bold" : "text-primary font-bold"}>
                  {bank.npaRate}%
                </TableCell>
                <TableCell>{bank.branches}</TableCell>
                <TableCell>
                  {bank.status === 'healthy' && <span className="h-3 w-3 rounded-full bg-green-500 inline-block shadow-[0_0_10px_rgba(34,197,94,0.5)]" />}
                  {bank.status === 'warning' && <span className="h-3 w-3 rounded-full bg-yellow-500 inline-block shadow-[0_0_10px_rgba(234,179,8,0.5)]" />}
                  {bank.status === 'critical' && <span className="h-3 w-3 rounded-full bg-red-500 inline-block animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]" />}
                </TableCell>
                <TableCell className="text-center">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    title="AI विश्लेषण"
                    onClick={() => handleAiInsight(bank)}
                    className="text-accent hover:text-accent hover:bg-accent/10 transition-all active:scale-90"
                  >
                    <Info className="h-5 w-5" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filteredBanks.length === 0 && (
          <div className="py-20 text-center text-muted-foreground font-black uppercase tracking-widest opacity-30">
            कोई डेटा नहीं मिला (No Data Found)
          </div>
        )}
      </CardContent>

      {selectedBank && (
        <AiInsightDialog 
          bank={selectedBank} 
          isOpen={isDialogOpen} 
          onOpenChange={setIsDialogOpen} 
        />
      )}
    </Card>
  );
}