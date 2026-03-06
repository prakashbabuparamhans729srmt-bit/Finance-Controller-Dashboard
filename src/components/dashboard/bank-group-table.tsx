"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BANK_GROUP_DATA } from "@/app/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

export function BankGroupTable() {
  const { toast } = useToast();

  const handleRowClick = (group: string) => {
    toast({
      title: `${group} विश्लेषण`,
      description: `${group} बैंक समूह के विस्तृत वित्तीय आंकड़ों की रिपोर्ट।`,
    });
  };

  return (
    <Card className="bg-card/40 border-white/5 shadow-2xl rounded-3xl overflow-hidden backdrop-blur-xl">
      <CardHeader className="pb-4 border-b border-white/5 bg-white/5">
        <CardTitle className="text-xl font-black flex items-center gap-3">
          <span className="p-2 bg-accent/10 rounded-xl text-accent glow-text">🏦</span>
          बैंक समूह प्रदर्शन (Bank Group Performance)
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-muted-foreground font-black uppercase text-[10px] tracking-widest">बैंक समूह</TableHead>
              <TableHead className="text-muted-foreground font-black uppercase text-[10px] tracking-widest text-center">NPA दर</TableHead>
              <TableHead className="text-muted-foreground font-black uppercase text-[10px] tracking-widest text-center">जमा वृद्धि</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {BANK_GROUP_DATA.map((row, i) => (
              <TableRow 
                key={i} 
                onClick={() => handleRowClick(row.group)}
                className="border-white/5 hover:bg-primary/5 transition-colors cursor-pointer group"
              >
                <TableCell className="font-bold py-5 tracking-tight group-hover:text-primary">{row.group}</TableCell>
                <TableCell className="text-center font-black text-destructive text-lg">{row.npa}</TableCell>
                <TableCell className="text-center font-black text-primary text-lg">{row.growth}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
