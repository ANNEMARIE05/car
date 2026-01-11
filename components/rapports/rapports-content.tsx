"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { BarChart3, Calendar, Download, TrendingUp, TrendingDown, Euro, Car, Users, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  donneesUtilisation,
  donneesRevenusDepenses,
  donneesKmConducteurs,
  donneesIncidentsConducteurs,
  resumeFinancier,
} from "@/data/rapports"
import { GraphiqueUtilisation } from "./graphique-utilisation"
import { GraphiqueRevenusDepenses } from "./graphique-revenus-depenses"
import { GraphiqueKmConducteurs } from "./graphique-km-conducteurs"
import { GraphiqueIncidents } from "./graphique-incidents"

type Periode = "7j" | "30j" | "90j" | "12m"

export function RapportsContent() {
  const [periode, setPeriode] = useState<Periode>("30j")

  const periodes: { value: Periode; label: string }[] = [
    { value: "7j", label: "7 jours" },
    { value: "30j", label: "30 jours" },
    { value: "90j", label: "90 jours" },
    { value: "12m", label: "12 mois" },
  ]

  const handleExport = (format: "pdf" | "excel" | "csv") => {
    // Logique d'export
    console.log(`Export ${format}`)
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-primary" />
            Rapports
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Tableaux de bord analytiques et exports</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Sélecteur de période */}
          <div className="flex items-center gap-2 bg-secondary/50 p-1 rounded-lg">
            <Calendar className="w-4 h-4 text-muted-foreground ml-2" />
            {periodes.map((p) => (
              <button
                key={p.value}
                onClick={() => setPeriode(p.value)}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  periode === p.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Boutons d'export */}
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => handleExport("pdf")} className="bg-transparent">
              <Download className="w-4 h-4 mr-1.5" />
              PDF
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExport("excel")} className="bg-transparent">
              <Download className="w-4 h-4 mr-1.5" />
              Excel
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExport("csv")} className="bg-transparent">
              <Download className="w-4 h-4 mr-1.5" />
              CSV
            </Button>
          </div>
        </div>
      </div>

      {/* KPIs financiers */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
          <Card className="p-4 bg-success/5 border-success/20">
            <div className="flex items-center justify-between mb-2">
              <Euro className="w-5 h-5 text-success" />
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <p className="text-2xl font-bold text-foreground">{resumeFinancier.revenuTotal.toLocaleString("fr-FR")}€</p>
            <p className="text-xs text-muted-foreground mt-1">Revenus totaux</p>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card className="p-4 bg-destructive/5 border-destructive/20">
            <div className="flex items-center justify-between mb-2">
              <Euro className="w-5 h-5 text-destructive" />
              <TrendingDown className="w-4 h-4 text-destructive" />
            </div>
            <p className="text-2xl font-bold text-foreground">
              {resumeFinancier.depensesTotal.toLocaleString("fr-FR")}€
            </p>
            <p className="text-xs text-muted-foreground mt-1">Dépenses totales</p>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="text-xs font-medium text-primary">+{resumeFinancier.tauxMarge}%</span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {resumeFinancier.margeGlobale.toLocaleString("fr-FR")}€
            </p>
            <p className="text-xs text-muted-foreground mt-1">Marge globale</p>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card className="p-4 bg-secondary border-border">
            <div className="flex items-center justify-between mb-2">
              <Car className="w-5 h-5 text-muted-foreground" />
              <span className="text-xs font-medium text-success">82%</span>
            </div>
            <p className="text-2xl font-bold text-foreground">82%</p>
            <p className="text-xs text-muted-foreground mt-1">Taux d&apos;utilisation moyen</p>
          </Card>
        </motion.div>
      </div>

      {/* Graphiques principaux */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="p-6 border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Taux d&apos;utilisation</h3>
                <p className="text-xs text-muted-foreground">Évolution mensuelle</p>
              </div>
              <Car className="w-5 h-5 text-primary" />
            </div>
            <GraphiqueUtilisation donnees={donneesUtilisation} />
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <Card className="p-6 border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Revenus vs Dépenses</h3>
                <p className="text-xs text-muted-foreground">Comparaison mensuelle</p>
              </div>
              <Euro className="w-5 h-5 text-primary" />
            </div>
            <GraphiqueRevenusDepenses donnees={donneesRevenusDepenses} />
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="p-6 border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Kilomètres par conducteur</h3>
                <p className="text-xs text-muted-foreground">Top 6 conducteurs</p>
              </div>
              <Users className="w-5 h-5 text-primary" />
            </div>
            <GraphiqueKmConducteurs donnees={donneesKmConducteurs} />
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <Card className="p-6 border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Incidents par conducteur</h3>
                <p className="text-xs text-muted-foreground">Nombre d&apos;incidents déclarés</p>
              </div>
              <AlertTriangle className="w-5 h-5 text-warning-foreground" />
            </div>
            <GraphiqueIncidents donnees={donneesIncidentsConducteurs} />
          </Card>
        </motion.div>
      </div>

      {/* Tableau récapitulatif */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card className="p-6 border-border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-semibold text-foreground">Récapitulatif financier mensuel</h3>
            <Button variant="outline" size="sm" onClick={() => handleExport("csv")} className="bg-transparent">
              <Download className="w-4 h-4 mr-1.5" />
              Exporter
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Mois
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Revenus
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Dépenses
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Marge
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Taux utilisation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {donneesRevenusDepenses.map((row, index) => {
                  const marge = row.revenus - row.depenses
                  const tauxUtilisation = donneesUtilisation[index]?.taux || 0
                  return (
                    <tr key={row.mois} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-4 py-3 text-sm font-medium text-foreground">{row.mois} 2025</td>
                      <td className="px-4 py-3 text-sm text-right text-success font-medium">
                        +{row.revenus.toLocaleString("fr-FR")}€
                      </td>
                      <td className="px-4 py-3 text-sm text-right text-destructive font-medium">
                        -{row.depenses.toLocaleString("fr-FR")}€
                      </td>
                      <td className="px-4 py-3 text-sm text-right text-foreground font-semibold">
                        {marge.toLocaleString("fr-FR")}€
                      </td>
                      <td className="px-4 py-3 text-sm text-right">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${tauxUtilisation >= 80 ? "bg-success/10 text-success" : tauxUtilisation >= 70 ? "bg-warning/10 text-warning-foreground" : "bg-destructive/10 text-destructive"}`}
                        >
                          {tauxUtilisation}%
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr className="bg-secondary/50 font-semibold">
                  <td className="px-4 py-3 text-sm text-foreground">Total</td>
                  <td className="px-4 py-3 text-sm text-right text-success">
                    +{resumeFinancier.revenuTotal.toLocaleString("fr-FR")}€
                  </td>
                  <td className="px-4 py-3 text-sm text-right text-destructive">
                    -{resumeFinancier.depensesTotal.toLocaleString("fr-FR")}€
                  </td>
                  <td className="px-4 py-3 text-sm text-right text-foreground">
                    {resumeFinancier.margeGlobale.toLocaleString("fr-FR")}€
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                      82% moy.
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
