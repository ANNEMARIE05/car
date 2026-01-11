"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface DonneeVehicule {
  vehicule: string
  cout: number
  marque: string
}

export function GraphiqueVehiculesCouteux({ donnees }: { donnees: DonneeVehicule[] }) {
  return (
    <div className="h-[250px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={donnees} layout="vertical" margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            tickFormatter={(v) => `${v}€`}
          />
          <YAxis
            type="category"
            dataKey="vehicule"
            tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
            width={80}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
            }}
            formatter={(value: number, _, props) => [`${value.toLocaleString("fr-FR")}€`, props.payload.marque]}
          />
          <Bar dataKey="cout" fill="#0f4c81" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
