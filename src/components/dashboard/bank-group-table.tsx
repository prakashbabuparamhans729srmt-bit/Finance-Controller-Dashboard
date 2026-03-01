"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BANK_GROUP_DATA } from "@/app/lib/mock-data";

export function BankGroupTable() {
  return (
    <Card className="bg-card/50 border-white/5 shadow-2xl rounded-3xl overflow-hidden">
      <CardHeader className="pb-4 border-b border-white/5 bg-white/5">
        <CardTitle className="text-xl font-black flex items-center gap-3">
          <span className="p-2 bg-accent/10 rounded-lg text-accent">🏦</span>
          बैंक समूह प्रदर्शन (Bank Group Performance)
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/5">
              <TableHead className="text-muted-foreground font-bold">बैंक समूह</TableHead>
              <TableHead className="text-muted-foreground font-bold text-center">NPA दर</TableHead>
              <TableHead className="text-muted-foreground font-bold text-center">जमा वृद्धि</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {BANK_GROUP_DATA.map((row, i) => (
              <TableRow key={i} className="border-white/5 hover:bg-white/5 transition-colors">
                <TableCell className="font-bold py-4">{row.group}</TableCell>
                <TableCell className="text-center font-black text-destructive">{row.npa}</TableCell>
                <TableCell className="text-center font-black text-primary">{row.growth}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
