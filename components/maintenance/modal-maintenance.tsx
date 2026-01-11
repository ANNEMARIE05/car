"use client"

import { motion, AnimatePresence } from "framer-motion"
import {
  X,
  Wrench,
  Car,
  Calendar,
  Euro,
  MapPin,
  User,
  Clock,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Package,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { type Maintenance, typeEntretienConfig, statutMaintenanceConfig } from "@/data/maintenance"

interface ModalMaintenanceProps {
  maintenance: Maintenance | null
  onFermer: () => void
}

export function ModalMaintenance({ maintenance, onFermer }: ModalMaintenanceProps) {
  if (!maintenance) return null

  const typeConfig = typeEntretienConfig[maintenance.type_entretien]
  const statutConfig = statutMaintenanceConfig[maintenance.statut_maintenance]

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
  }

  return (
    <AnimatePresence>
      {maintenance && (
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
            transition={{ duration: 0.3 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[85vh] bg-card rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Wrench className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">{maintenance.reference_maintenance}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeConfig.couleur}`}>
                      {typeConfig.label}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statutConfig.couleur}`}>
                      {statutConfig.label}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={onFermer}
                className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Véhicule */}
              <Card className="p-4 bg-secondary/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Car className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{maintenance.immatriculation}</p>
                    <p className="text-sm text-muted-foreground">{maintenance.marque_modele}</p>
                  </div>
                </div>
              </Card>

              {/* Description */}
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  Description
                </h3>
                <p className="text-sm text-muted-foreground">{maintenance.description_entretien}</p>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 bg-secondary/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-xs font-medium text-muted-foreground">Date prévue</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground">{formatDate(maintenance.date_prevue)}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {maintenance.kilometrage_prevu.toLocaleString("fr-FR")} km
                  </p>
                </Card>

                {maintenance.date_realisation && (
                  <Card className="p-4 bg-success/5 border-success/20">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-success" />
                      <span className="text-xs font-medium text-muted-foreground">Date réalisation</span>
                    </div>
                    <p className="text-sm font-semibold text-foreground">{formatDate(maintenance.date_realisation)}</p>
                    {maintenance.kilometrage_reel && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {maintenance.kilometrage_reel.toLocaleString("fr-FR")} km
                      </p>
                    )}
                  </Card>
                )}
              </div>

              {/* Coûts */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 bg-secondary/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Euro className="w-4 h-4 text-primary" />
                    <span className="text-xs font-medium text-muted-foreground">Coût estimé</span>
                  </div>
                  <p className="text-lg font-bold text-foreground">
                    {maintenance.cout_estime.toLocaleString("fr-FR")}€
                  </p>
                </Card>

                {maintenance.cout_reel && (
                  <Card
                    className={`p-4 ${maintenance.cout_reel > maintenance.cout_estime ? "bg-destructive/5 border-destructive/20" : "bg-success/5 border-success/20"}`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {maintenance.cout_reel > maintenance.cout_estime ? (
                        <AlertTriangle className="w-4 h-4 text-destructive" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-success" />
                      )}
                      <span className="text-xs font-medium text-muted-foreground">Coût réel</span>
                    </div>
                    <p className="text-lg font-bold text-foreground">
                      {maintenance.cout_reel.toLocaleString("fr-FR")}€
                    </p>
                  </Card>
                )}
              </div>

              {/* Garage et responsable */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="text-xs font-medium text-muted-foreground">Garage</span>
                  </div>
                  <p className="text-sm font-medium text-foreground">{maintenance.garage}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <User className="w-4 h-4 text-primary" />
                    <span className="text-xs font-medium text-muted-foreground">Responsable</span>
                  </div>
                  <p className="text-sm font-medium text-foreground">{maintenance.responsable}</p>
                </div>
              </div>

              {/* Temps d'immobilisation */}
              <div className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Temps d&apos;immobilisation</p>
                  <p className="text-sm font-medium text-foreground">
                    {maintenance.temps_immobilisation} jour{maintenance.temps_immobilisation > 1 ? "s" : ""}
                  </p>
                </div>
              </div>

              {/* Pièces changées */}
              {maintenance.pieces_changees && maintenance.pieces_changees.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Package className="w-4 h-4 text-primary" />
                    Pièces changées
                  </h3>
                  <div className="space-y-2">
                    {maintenance.pieces_changees.map((piece, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-secondary/30 rounded-lg">
                        <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                        <span className="text-sm text-foreground">{piece}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Observations */}
              {maintenance.observations && (
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-2">Observations</h3>
                  <p className="text-sm text-muted-foreground p-3 bg-secondary/30 rounded-lg">
                    {maintenance.observations}
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-border shrink-0">
              <Button variant="outline" onClick={onFermer}>
                Fermer
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
