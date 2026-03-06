"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PRIORITY_SECTOR_DATA } from "@/app/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

export function PrioritySectorTable() {
  const { toast } = useToast();

  const handleRowClick = (sector: string) => {
    toast({
      title: `${sector} सेक्टर`,
      description: `प्राथमिकता क्षेत्र के तहत ${sector} ऋण लक्ष्य और उपलब्धि का विश्लेषण।`,
    });
  };

  return (
    <Card className="bg-card/40 border-white/5 shadow-2xl rounded-3xl overflow-hidden backdrop-blur-xl">
      <CardHeader className="pb-4 border-b border-white/5 bg-white/5">
        <CardTitle className="text-xl font-black flex items-center gap-3">
          <span className="p-2 bg-primary/10 rounded-xl text-primary glow-text">🎯</span>
          प्राथमिकता क्षेत्र लक्ष्य (Priority Sector Targets)
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/5 hover:bg-transparent">
              <TableHead className="text-muted-foreground font-black uppercase text-[10px] tracking-widest">प्राथमिकता क्षेत्र</TableHead>
              <TableHead className="text-muted-foreground font-black uppercase text-[10px] tracking-widest text-center">लक्ष्य</TableHead>
              <TableHead className="text-muted-foreground font-black uppercase text-[10px] tracking-widest text-center">उपलब्धि</TableHead>
              <TableHead className="text-muted-foreground font-black uppercase text-[10px] tracking-widest text-center">स्थिति</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {PRIORITY_SECTOR_DATA.map((row, i) => (
              <TableRow 
                key={i} 
                onClick={() => handleRowClick(row.sector)}
                className="border-white/5 hover:bg-primary/5 transition-colors cursor-pointer group"
              >
                <TableCell className="font-bold py-5 tracking-tight group-hover:text-primary">{row.sector}</TableCell>
                <TableCell className="text-center font-bold">{row.target}</TableCell>
                <TableCell className="text-center font-black text-primary text-lg">{row.achievement}</TableCell>
                <TableCell className="text-center">
                  <span className={`h-4 w-4 rounded-full inline-block group-hover:animate-ping ${
                    row.status === 'healthy' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]'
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
