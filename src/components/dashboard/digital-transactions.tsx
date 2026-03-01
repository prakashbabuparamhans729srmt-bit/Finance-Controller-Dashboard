
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DIGITAL_TRANSACTIONS } from "@/app/lib/mock-data";
import { Zap } from "lucide-react";

export function DigitalTransactions() {
  return (
    <Card className="bg-card/50 border-white/5 shadow-2xl rounded-3xl overflow-hidden">
      <CardHeader className="pb-4 border-b border-white/5 bg-white/5">
        <CardTitle className="text-xl font-black flex items-center gap-3">
          <Zap className="h-6 w-6 text-primary animate-pulse" />
          डिजिटल लेनदेन मॉनिटर (Digital Transactions)
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/5">
              <TableHead className="text-muted-foreground font-bold">माध्यम (Type)</TableHead>
              <TableHead className="text-muted-foreground font-bold text-center">संख्या (Volume)</TableHead>
              <TableHead className="text-muted-foreground font-bold text-center">मूल्य (Value)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {DIGITAL_TRANSACTIONS.map((row, i) => (
              <TableRow key={i} className="border-white/5 hover:bg-white/5 transition-colors">
                <TableCell className="font-bold py-4">{row.type}</TableCell>
                <TableCell className="text-center font-black">{row.volume}</TableCell>
                <TableCell className="text-center font-black text-primary">{row.value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
