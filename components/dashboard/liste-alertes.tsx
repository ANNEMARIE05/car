"use client"

import { motion } from "framer-motion"
import { AlertTriangle, Calendar, Wrench, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { vehicules } from "@/data/vehicules"

interface Alerte {
  id: string
  type: "assurance" | "controle" | "entretien" | "retard"
  message: string
  vehicule: string
  urgence: "haute" | "moyenne" | "basse"
  date: string
}

function genererAlertes(): Alerte[] {
  const alertes: Alerte[] = []
  const aujourdHui = new Date()

  vehicules.forEach((v) => {
    const echeanceAssurance = new Date(v.echeanceAssurance)
    const joursAvantAssurance = Math.ceil((echeanceAssurance.getTime() - aujourdHui.getTime()) / (1000 * 60 * 60 * 24))

    if (joursAvantAssurance <= 30 && joursAvantAssurance > 0) {
      alertes.push({
        id: `ass-${v.id}`,
        type: "assurance",
        message: `Assurance expire dans ${joursAvantAssurance} jours`,
        vehicule: `${v.marqueModele} (${v.immatriculation})`,
        urgence: joursAvantAssurance <= 7 ? "haute" : "moyenne",
        date: v.echeanceAssurance,
      })
    }

    const controleTechnique = new Date(v.controleTechnique)
    const joursAvantControle = Math.ceil((controleTechnique.getTime() - aujourdHui.getTime()) / (1000 * 60 * 60 * 24))

    if (joursAvantControle <= 0) {
      alertes.push({
        id: `ct-${v.id}`,
        type: "controle",
        message: "Contrôle technique expiré",
        vehicule: `${v.marqueModele} (${v.immatriculation})`,
        urgence: "haute",
        date: v.controleTechnique,
      })
    } else if (joursAvantControle <= 30) {
      alertes.push({
        id: `ct-${v.id}`,
        type: "controle",
        message: `Contrôle technique dans ${joursAvantControle} jours`,
        vehicule: `${v.marqueModele} (${v.immatriculation})`,
        urgence: joursAvantControle <= 7 ? "haute" : "moyenne",
        date: v.controleTechnique,
      })
    }

    const prochainEntretien = new Date(v.prochainEntretienDate)
    const joursAvantEntretien = Math.ceil((prochainEntretien.getTime() - aujourdHui.getTime()) / (1000 * 60 * 60 * 24))

    if (joursAvantEntretien <= 30 && joursAvantEntretien > 0) {
      alertes.push({
        id: `ent-${v.id}`,
        type: "entretien",
        message: `Entretien prévu dans ${joursAvantEntretien} jours`,
        vehicule: `${v.marqueModele} (${v.immatriculation})`,
        urgence: "basse",
        date: v.prochainEntretienDate,
      })
    }
  })

  return alertes
    .sort((a, b) => {
      const ordreUrgence = { haute: 0, moyenne: 1, basse: 2 }
      return ordreUrgence[a.urgence] - ordreUrgence[b.urgence]
    })
    .slice(0, 5)
}

const icones = {
  assurance: AlertTriangle,
  controle: Calendar,
  entretien: Wrench,
  retard: Clock,
}

const couleursUrgence = {
  haute: "bg-destructive/10 text-destructive border-destructive/20",
  moyenne: "bg-warning/10 text-warning-foreground border-warning/20",
  basse: "bg-primary/10 text-primary border-primary/20",
}

export function ListeAlertes() {
  const alertes = genererAlertes()

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-warning" />
          Alertes actives
          <span className="ml-auto text-xs font-normal text-muted-foreground">{alertes.length} alertes</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {alertes.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">Aucune alerte active</p>
        ) : (
          alertes.map((alerte, index) => {
            const Icone = icones[alerte.type]
            return (
              <motion.div
                key={alerte.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-3 rounded-lg border ${couleursUrgence[alerte.urgence]}`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded-md bg-current/10">
                    <Icone className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{alerte.message}</p>
                    <p className="text-xs opacity-80 mt-0.5 truncate">{alerte.vehicule}</p>
                  </div>
                </div>
              </motion.div>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
