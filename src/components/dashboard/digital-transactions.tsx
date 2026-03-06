"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DIGITAL_TRANSACTIONS } from "@/app/lib/mock-data";
import { Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function DigitalTransactions() {
  const { toast } = useToast();

  const handleRowClick = (type: string) => {
    toast({
      title: `${type} लेनदेन`,
      description: `${type} के माध्यम से हुए लेनदेन का वॉल्यूम और वैल्यू विश्लेषण।`,
    });
  };

  return (
    <Card className="bg-card/40 border-white/5 shadow-2xl rounded-3xl overflow-hidden backdrop-blur-xl">
      <CardHeader className="pb-4 border-b border-white/5 bg-white/5">
        <CardTitle className="text-xl font-black flex items-center gap-3">
          <Zap className="h-7 w-7 text-primary animate-pulse glow-text" />
          डिजिटल लेनदेन मॉनिटर (Digital Transactions)
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-muted-foreground font-black uppercase text-[10px] tracking-widest">माध्यम (Type)</TableHead>
              <TableHead className="text-muted-foreground font-black uppercase text-[10px] tracking-widest text-center">संख्या (Volume)</TableHead>
              <TableHead className="text-muted-foreground font-black uppercase text-[10px] tracking-widest text-center">मूल्य (Value)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {DIGITAL_TRANSACTIONS.map((row, i) => (
              <TableRow 
                key={i} 
                onClick={() => handleRowClick(row.type)}
                className="border-white/5 hover:bg-primary/5 transition-colors cursor-pointer group"
              >
                <TableCell className="font-black py-5 group-hover:text-primary tracking-tight">{row.type}</TableCell>
                <TableCell className="text-center font-black text-lg">{row.volume}</TableCell>
                <TableCell className="text-center font-black text-primary text-lg">{row.value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
