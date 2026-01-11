"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import type { DonneesKmConducteur } from "@/data/rapports"

interface GraphiqueKmConducteursProps {
  donnees: DonneesKmConducteur[]
}

export function GraphiqueKmConducteurs({ donnees }: GraphiqueKmConducteursProps) {
  const donneesTries = [...donnees].sort((a, b) => b.km - a.km)

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={donneesTries} layout="vertical" margin={{ top: 5, right: 20, left: 60, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
          <XAxis
            type="number"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickFormatter={(value) => `${value / 1000}k`}
          />
          <YAxis
            type="category"
            dataKey="conducteur"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            width={60}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
            labelStyle={{ color: "var(--foreground)", fontWeight: "bold" }}
            formatter={(value: number) => [`${value.toLocaleString("fr-FR")} km`, "Distance"]}
          />
          <Bar dataKey="km" radius={[0, 4, 4, 0]}>
            {donneesTries.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.couleur} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
