"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import type { DonneesIncidents } from "@/data/rapports"

interface GraphiqueIncidentsProps {
  donnees: DonneesIncidents[]
}

export function GraphiqueIncidents({ donnees }: GraphiqueIncidentsProps) {
  const donneesTries = [...donnees].sort((a, b) => b.incidents - a.incidents)

  const getBarColor = (incidents: number) => {
    if (incidents === 0) return "var(--success)"
    if (incidents === 1) return "var(--warning)"
    return "var(--destructive)"
  }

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
            allowDecimals={false}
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
            formatter={(value: number) => [value, "Incidents"]}
          />
          <Bar dataKey="incidents" radius={[0, 4, 4, 0]}>
            {donneesTries.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.incidents)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
