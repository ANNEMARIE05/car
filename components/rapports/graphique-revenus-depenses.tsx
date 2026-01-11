"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import type { DonneesRevenus } from "@/data/rapports"

interface GraphiqueRevenusDepensesProps {
  donnees: DonneesRevenus[]
}

export function GraphiqueRevenusDepenses({ donnees }: GraphiqueRevenusDepensesProps) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={donnees} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="mois"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickFormatter={(value) => `${value / 1000}k€`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
            labelStyle={{ color: "var(--foreground)", fontWeight: "bold" }}
            formatter={(value: number, name: string) => [
              `${value.toLocaleString("fr-FR")}€`,
              name === "revenus" ? "Revenus" : "Dépenses",
            ]}
          />
          <Legend
            formatter={(value) => (value === "revenus" ? "Revenus" : "Dépenses")}
            wrapperStyle={{ fontSize: 12 }}
          />
          <Bar dataKey="revenus" fill="var(--success)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="depenses" fill="var(--destructive)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
