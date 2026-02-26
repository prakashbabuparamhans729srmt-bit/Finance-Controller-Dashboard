"use client"

import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BANK_DETAILS } from "@/app/lib/mock-data";
import { Input } from '@/components/ui/input';
import { Search, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AiInsightDialog } from './ai-insight-dialog';

export function BankTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBank, setSelectedBank] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredBanks = BANK_DETAILS.filter(bank => 
    bank.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAiInsight = (bank: any) => {
    setSelectedBank(bank);
    setIsDialogOpen(true);
  };

  return (
    <Card className="shadow-sm border-none overflow-hidden">
      <CardHeader className="pb-4 flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-bold">📋 बैंकवार विवरण तालिका (Bank Performance Table)</CardTitle>
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="बैंक/शाखा खोजें..." 
            className="pl-9 bg-muted/50 border-none h-9 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="font-bold">बैंक का नाम</TableHead>
              <TableHead className="font-bold">कुल जमा (Cr)</TableHead>
              <TableHead className="font-bold">कुल ऋण (Cr)</TableHead>
              <TableHead className="font-bold">NPA (Cr)</TableHead>
              <TableHead className="font-bold">NPA दर (%)</TableHead>
              <TableHead className="font-bold">शाखाएं</TableHead>
              <TableHead className="font-bold">स्थिति</TableHead>
              <TableHead className="font-bold text-center">कार्रवाई</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBanks.map((bank) => (
              <TableRow key={bank.id} className="hover:bg-muted/20 transition-colors">
                <TableCell className="font-medium">{bank.name}</TableCell>
                <TableCell>{bank.deposits}</TableCell>
                <TableCell>{bank.loans}</TableCell>
                <TableCell>{bank.npaAmount}</TableCell>
                <TableCell className={bank.npaRate > 10 ? "text-destructive font-bold" : ""}>
                  {bank.npaRate}%
                </TableCell>
                <TableCell>{bank.branches}</TableCell>
                <TableCell>
                  {bank.status === 'healthy' && <span className="h-3 w-3 rounded-full bg-green-500 inline-block" />}
                  {bank.status === 'warning' && <span className="h-3 w-3 rounded-full bg-yellow-500 inline-block" />}
                  {bank.status === 'critical' && <span className="h-3 w-3 rounded-full bg-red-500 inline-block animate-pulse" />}
                </TableCell>
                <TableCell className="text-center">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    title="AI विश्लेषण"
                    onClick={() => handleAiInsight(bank)}
                    className="text-accent hover:text-accent hover:bg-accent/10"
                  >
                    <Info className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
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
