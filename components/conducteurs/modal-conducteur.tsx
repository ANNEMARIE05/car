"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Phone, Mail, Car, FileText, Calendar, AlertTriangle, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Conducteur } from "@/data/conducteurs"

interface ModalConducteurProps {
  conducteur: Conducteur | null
  onFermer: () => void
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

export function ModalConducteur({ conducteur, onFermer }: ModalConducteurProps) {
  if (!conducteur) return null

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  const joursAvantExpiration = () => {
    const aujourdHui = new Date()
    const expiration = new Date(conducteur.date_expiration_permis)
    return Math.ceil((expiration.getTime() - aujourdHui.getTime()) / (1000 * 60 * 60 * 24))
  }

  const joursPermis = joursAvantExpiration()
  const permisExpireBientot = joursPermis <= 60

  return (
    <AnimatePresence>
      {conducteur && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50"
            onClick={onFermer}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-2xl sm:max-h-[90vh] bg-card rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-start justify-between shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary">
                    {conducteur.prenom[0]}
                    {conducteur.nom[0]}
                  </span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">
                    {conducteur.prenom} {conducteur.nom}
                  </h2>
                  <p className="text-sm text-muted-foreground capitalize">{conducteur.type_conducteur}</p>
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border mt-2 ${statutStyles[conducteur.statut_conducteur]}`}
                  >
                    {statutLabels[conducteur.statut_conducteur]}
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={onFermer}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Contact */}
              <section>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">Contact</h3>
                <Card className="p-4 bg-secondary/30 border-border">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Phone className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Téléphone</p>
                        <p className="text-sm font-medium text-foreground">{conducteur.telephone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Email</p>
                        <p className="text-sm font-medium text-foreground">{conducteur.email}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </section>

              {/* Permis */}
              <section>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
                  Permis de conduire
                </h3>
                <Card
                  className={`p-4 border ${permisExpireBientot ? "border-warning/50 bg-warning/5" : "border-border bg-secondary/30"}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-muted-foreground">Numéro de permis</p>
                        <p className="text-sm font-mono font-medium text-foreground">{conducteur.numero_permis}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Date d&apos;expiration</p>
                        <p className="text-sm font-medium text-foreground">
                          {formatDate(conducteur.date_expiration_permis)}
                        </p>
                      </div>
                    </div>
                    {permisExpireBientot && (
                      <div className="flex items-center gap-1.5 text-warning-foreground bg-warning/10 px-3 py-1.5 rounded-full">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="text-sm font-medium">{joursPermis}j</span>
                      </div>
                    )}
                  </div>
                </Card>
              </section>

              {/* Véhicule assigné */}
              {conducteur.vehicule_assigne && (
                <section>
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
                    Véhicule assigné
                  </h3>
                  <Card className="p-4 bg-primary/5 border-primary/20">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Car className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{conducteur.vehicule_assigne}</p>
                        <p className="text-xs text-muted-foreground">Véhicule actuellement assigné</p>
                      </div>
                    </div>
                  </Card>
                </section>
              )}

              {/* Statistiques */}
              <section>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">Statistiques</h3>
                <div className="grid grid-cols-3 gap-4">
                  <Card className="p-4 bg-secondary/30 border-border text-center">
                    <p className="text-2xl font-bold text-foreground">{conducteur.total_km.toLocaleString("fr-FR")}</p>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center justify-center gap-1">
                      <MapPin className="w-3 h-3" /> km parcourus
                    </p>
                  </Card>
                  <Card className="p-4 bg-secondary/30 border-border text-center">
                    <p className="text-2xl font-bold text-foreground">{conducteur.incidents}</p>
                    <p className="text-xs text-muted-foreground mt-1">Incidents</p>
                  </Card>
                  <Card className="p-4 bg-secondary/30 border-border text-center">
                    <p className="text-2xl font-bold text-foreground flex items-center justify-center gap-1">
                      <Calendar className="w-5 h-5 text-primary" />
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Depuis {formatDate(conducteur.date_embauche)}</p>
                  </Card>
                </div>
              </section>

              {/* Documents */}
              <section>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">Documents</h3>
                <div className="space-y-2">
                  {conducteur.documents.map((doc, index) => (
                    <Card key={index} className="p-3 bg-secondary/30 border-border flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                          <FileText className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{doc.nom}</p>
                          <p className="text-xs text-muted-foreground">{doc.type}</p>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">{formatDate(doc.dateAjout)}</span>
                    </Card>
                  ))}
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-border flex items-center justify-end gap-3 shrink-0">
              <Button variant="outline" onClick={onFermer}>
                Fermer
              </Button>
              <Button>Modifier</Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
