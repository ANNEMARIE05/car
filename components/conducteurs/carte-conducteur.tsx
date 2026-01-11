"use client"

import { motion } from "framer-motion"
import { Phone, Mail, Car, AlertTriangle, Eye, Pencil } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Conducteur } from "@/data/conducteurs"

interface CarteConducteurProps {
  conducteur: Conducteur
  index: number
  onVoir: () => void
  onEditer: () => void
}

const statutStyles = {
  actif: "bg-success/10 text-success border-success/20",
  inactif: "bg-secondary text-muted-foreground border-border",
  suspendu: "bg-destructive/10 text-destructive border-destructive/20",
}

const statutLabels = {
  actif: "Actif",
  inactif: "Inactif",
  suspendu: "Suspendu",
}

const typeLabels = {
  interne: "Interne",
  externe: "Externe",
  occasionnel: "Occasionnel",
}

export function CarteConducteur({ conducteur, index, onVoir, onEditer }: CarteConducteurProps) {
  const joursAvantExpiration = () => {
    const aujourdHui = new Date()
    const expiration = new Date(conducteur.date_expiration_permis)
    return Math.ceil((expiration.getTime() - aujourdHui.getTime()) / (1000 * 60 * 60 * 24))
  }

  const joursPermis = joursAvantExpiration()
  const permisExpireBientot = joursPermis <= 60

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <Card className="p-4 hover:shadow-lg transition-all duration-200 border-border group">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <span className="text-lg font-bold text-primary">
              {conducteur.prenom[0]}
              {conducteur.nom[0]}
            </span>
          </div>

          {/* Infos */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-foreground">
                  {conducteur.prenom} {conducteur.nom}
                </h3>
                <span className="text-xs text-muted-foreground">{typeLabels[conducteur.type_conducteur]}</span>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statutStyles[conducteur.statut_conducteur]}`}
              >
                {statutLabels[conducteur.statut_conducteur]}
              </span>
            </div>

            <div className="mt-3 space-y-1.5">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-3.5 h-3.5" />
                <span className="truncate">{conducteur.telephone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-3.5 h-3.5" />
                <span className="truncate">{conducteur.email}</span>
              </div>
              {conducteur.vehicule_assigne && (
                <div className="flex items-center gap-2 text-sm text-primary">
                  <Car className="w-3.5 h-3.5" />
                  <span>{conducteur.vehicule_assigne}</span>
                </div>
              )}
            </div>

            {permisExpireBientot && (
              <div className="mt-3 flex items-center gap-1.5 text-xs text-warning-foreground bg-warning/10 px-2 py-1 rounded-md w-fit">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Permis expire dans {joursPermis}j</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-4 pt-4 border-t border-border">
          <Button variant="outline" size="sm" onClick={onVoir} className="flex-1 bg-transparent">
            <Eye className="w-4 h-4 mr-1.5" />
            Voir
          </Button>
          <Button variant="outline" size="sm" onClick={onEditer} className="flex-1 bg-transparent">
            <Pencil className="w-4 h-4 mr-1.5" />
            Modifier
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}
