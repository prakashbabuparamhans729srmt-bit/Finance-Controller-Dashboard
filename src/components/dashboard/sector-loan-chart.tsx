"use client"

import { Pie, PieChart, ResponsiveContainer, Cell, Legend } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SECTOR_LOAN_DISTRIBUTION } from "@/app/lib/mock-data"

export function SectorLoanChart() {
  return (
    <Card className="col-span-1 shadow-sm border-none">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold">क्षेत्रवार ऋण वितरण (Sector-wise Loan Distribution)</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center items-center">
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={SECTOR_LOAN_DISTRIBUTION}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {SECTOR_LOAN_DISTRIBUTION.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
