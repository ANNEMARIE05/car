"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { TrendingUp, TrendingDown } from "lucide-react"
import { Card } from "@/components/ui/card"

interface CarteKPIProps {
  titre: string
  valeur: string
  icone: LucideIcon
  tendance: string
  tendancePositive: boolean
}

export function CarteKPI({ titre, valeur, icone: Icone, tendance, tendancePositive }: CarteKPIProps) {
  return (
    <motion.div whileHover={{ y: -4, scale: 1.02 }} transition={{ duration: 0.2 }}>
      <Card className="p-5 bg-card border-border hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{titre}</p>
            <p className="text-2xl font-bold text-foreground">{valeur}</p>
            <div className="flex items-center gap-1.5">
              {tendancePositive ? (
                <TrendingUp className="w-3.5 h-3.5 text-success" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 text-destructive" />
              )}
              <span className={`text-xs font-medium ${tendancePositive ? "text-success" : "text-destructive"}`}>
                {tendance}
              </span>
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
            <Icone className="w-5 h-5 text-primary" />
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
