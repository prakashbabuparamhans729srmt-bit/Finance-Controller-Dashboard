"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PRIORITY_SECTOR_DATA } from "@/app/lib/mock-data";

export function PrioritySectorTable() {
  return (
    <Card className="bg-card/50 border-white/5 shadow-2xl rounded-3xl overflow-hidden">
      <CardHeader className="pb-4 border-b border-white/5 bg-white/5">
        <CardTitle className="text-xl font-black flex items-center gap-3">
          <span className="p-2 bg-primary/10 rounded-lg text-primary">🎯</span>
          प्राथमिकता क्षेत्र लक्ष्य (Priority Sector Targets)
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/5">
              <TableHead className="text-muted-foreground font-bold">प्राथमिकता क्षेत्र</TableHead>
              <TableHead className="text-muted-foreground font-bold text-center">लक्ष्य</TableHead>
              <TableHead className="text-muted-foreground font-bold text-center">उपलब्धि</TableHead>
              <TableHead className="text-muted-foreground font-bold text-center">स्थिति</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {PRIORITY_SECTOR_DATA.map((row, i) => (
              <TableRow key={i} className="border-white/5 hover:bg-white/5 transition-colors">
                <TableCell className="font-bold py-4">{row.sector}</TableCell>
                <TableCell className="text-center font-bold">{row.target}</TableCell>
                <TableCell className="text-center font-black text-primary">{row.achievement}</TableCell>
                <TableCell className="text-center">
                  <span className={`h-3 w-3 rounded-full inline-block ${
                    row.status === 'healthy' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.5)]'
                  }`} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
