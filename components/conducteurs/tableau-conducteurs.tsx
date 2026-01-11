"use client"

import { motion } from "framer-motion"
import { Eye, Pencil, AlertTriangle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Conducteur } from "@/data/conducteurs"

interface TableauConducteursProps {
  conducteurs: Conducteur[]
  onVoir: (c: Conducteur) => void
  onEditer: (c: Conducteur) => void
}

const statutStyles = {
  actif: "bg-success/10 text-success",
  inactif: "bg-secondary text-muted-foreground",
  suspendu: "bg-destructive/10 text-destructive",
}

const statutLabels = {
  actif: "Actif",
  inactif: "Inactif",
  suspendu: "Suspendu",
}

export function TableauConducteurs({ conducteurs, onVoir, onEditer }: TableauConducteursProps) {
  const joursAvantExpiration = (date: string) => {
    const aujourdHui = new Date()
    const expiration = new Date(date)
    return Math.ceil((expiration.getTime() - aujourdHui.getTime()) / (1000 * 60 * 60 * 24))
  }

  return (
    <Card className="overflow-hidden border-border">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-secondary/50 border-b border-border">
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Conducteur
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Contact
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Permis
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Véhicule
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Statut
              </th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {conducteurs.map((c, index) => {
              const joursPermis = joursAvantExpiration(c.date_expiration_permis)
              const permisExpireBientot = joursPermis <= 60

              return (
                <motion.tr
                  key={c.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="hover:bg-secondary/30 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">
                          {c.prenom[0]}
                          {c.nom[0]}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {c.prenom} {c.nom}
                        </p>
                        <p className="text-xs text-muted-foreground capitalize">{c.type_conducteur}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-foreground">{c.telephone}</p>
                    <p className="text-xs text-muted-foreground">{c.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono text-foreground">{c.numero_permis}</span>
                      {permisExpireBientot && <AlertTriangle className="w-4 h-4 text-warning-foreground" />}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-foreground">{c.vehicule_assigne || "-"}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${statutStyles[c.statut_conducteur]}`}
                    >
                      {statutLabels[c.statut_conducteur]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => onVoir(c)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => onEditer(c)}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
