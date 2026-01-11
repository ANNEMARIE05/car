"use client"

import type React from "react"

import { motion, AnimatePresence } from "framer-motion"
import { X, Car, MapPin, FileCheck, User, Wrench, Euro, TrendingUp, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Vehicule } from "@/data/vehicules"

interface ModalVehiculeProps {
  vehicule: Vehicule | null
  onFermer: () => void
}

const statutStyles = {
  disponible: "bg-success/10 text-success border-success/20",
  en_location: "bg-primary/10 text-primary border-primary/20",
  maintenance: "bg-warning/10 text-warning-foreground border-warning/20",
  hors_service: "bg-destructive/10 text-destructive border-destructive/20",
}

const statutLabels = {
  disponible: "Disponible",
  en_location: "En location",
  maintenance: "Maintenance",
  hors_service: "Hors service",
}

const etatCarrosserieStyles = {
  excellent: "text-success",
  bon: "text-primary",
  moyen: "text-warning-foreground",
  mauvais: "text-destructive",
}

export function ModalVehicule({ vehicule, onFermer }: ModalVehiculeProps) {
  if (!vehicule) return null

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  const joursAvantEcheance = (date: string) => {
    const aujourdHui = new Date()
    const echeance = new Date(date)
    return Math.ceil((echeance.getTime() - aujourdHui.getTime()) / (1000 * 60 * 60 * 24))
  }

  const assuranceJours = joursAvantEcheance(vehicule.echeanceAssurance)
  const controleJours = joursAvantEcheance(vehicule.controleTechnique)

  return (
    <AnimatePresence>
      {vehicule && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50"
            onClick={onFermer}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-4xl sm:max-h-[90vh] bg-card rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-start justify-between shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-sm bg-secondary overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=128&h=128&fit=crop"
                    alt={vehicule.marqueModele}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">{vehicule.marqueModele}</h2>
                  <p className="text-sm text-muted-foreground font-mono">{vehicule.immatriculation}</p>
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border mt-2 ${
                      statutStyles[vehicule.statutVehicule]
                    }`}
                  >
                    {statutLabels[vehicule.statutVehicule]}
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={onFermer}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Carte d'identité */}
              <section>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Car className="w-4 h-4 text-primary" />
                  Carte d&apos;identité
                </h3>
                <Card className="p-4 bg-secondary/30 border-border">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <InfoItem label="N° de châssis" value={vehicule.numeroChassis} mono />
                    <InfoItem label="Type carburant" value={vehicule.typeCarburant} capitalize />
                    <InfoItem label="Mise en circulation" value={formatDate(vehicule.dateMiseCirculation)} />
                    <InfoItem label="Kilométrage" value={`${vehicule.kilometrageActuel.toLocaleString("fr-FR")} km`} />
                    <InfoItem
                      label="Localisation"
                      value={vehicule.localisationActuelle}
                      icon={<MapPin className="w-3.5 h-3.5" />}
                    />
                    <InfoItem
                      label="État carrosserie"
                      value={vehicule.etatCarrosserie}
                      capitalize
                      className={etatCarrosserieStyles[vehicule.etatCarrosserie]}
                    />
                  </div>
                </Card>
              </section>

              {/* Suivi administratif */}
              <section>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-primary" />
                  Suivi administratif
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card
                    className={`p-4 border ${assuranceJours <= 30 ? "border-warning/50 bg-warning/5" : "border-border bg-secondary/30"}`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Assurance</p>
                        <p className="font-medium text-foreground">{vehicule.assuranceInfo}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Expire le {formatDate(vehicule.echeanceAssurance)}
                        </p>
                      </div>
                      {assuranceJours <= 30 && (
                        <div className="flex items-center gap-1 text-warning-foreground bg-warning/10 px-2 py-1 rounded-full">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span className="text-xs font-medium">{assuranceJours}j</span>
                        </div>
                      )}
                    </div>
                  </Card>

                  <Card
                    className={`p-4 border ${controleJours <= 30 ? "border-destructive/50 bg-destructive/5" : "border-border bg-secondary/30"}`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Contrôle technique</p>
                        <p className="font-medium text-foreground">{formatDate(vehicule.controleTechnique)}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {controleJours <= 0 ? "Expiré" : `Dans ${controleJours} jours`}
                        </p>
                      </div>
                      {controleJours <= 30 && (
                        <div
                          className={`flex items-center gap-1 px-2 py-1 rounded-full ${controleJours <= 0 ? "text-destructive bg-destructive/10" : "text-warning-foreground bg-warning/10"}`}
                        >
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span className="text-xs font-medium">{controleJours <= 0 ? "!" : `${controleJours}j`}</span>
                        </div>
                      )}
                    </div>
                  </Card>
                </div>
              </section>

              {/* Allocation / Location */}
              {vehicule.conducteurActuel && (
                <section>
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Allocation actuelle
                  </h3>
                  <Card className="p-4 bg-primary/5 border-primary/20">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-lg font-semibold text-primary">
                          {vehicule.conducteurActuel
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{vehicule.conducteurActuel}</p>
                        <p className="text-sm text-muted-foreground">
                          Du {vehicule.dateDebutAllocation ? formatDate(vehicule.dateDebutAllocation) : "-"} au{" "}
                          {vehicule.dateFinPrevue ? formatDate(vehicule.dateFinPrevue) : "-"}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{vehicule.coutAllocation}€</p>
                        <p className="text-xs text-muted-foreground">/ mois</p>
                      </div>
                    </div>
                  </Card>
                </section>
              )}

              {/* Maintenance */}
              <section>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-primary" />
                  Maintenance
                </h3>
                <Card className="p-4 bg-secondary/30 border-border">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Prochain entretien</p>
                      <p className="font-medium text-foreground">{formatDate(vehicule.prochainEntretienDate)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">ou à</p>
                      <p className="font-medium text-foreground">
                        {vehicule.prochainEntretienKm.toLocaleString("fr-FR")} km
                      </p>
                    </div>
                  </div>

                  {vehicule.historiqueEntretiens.length > 0 && (
                    <div className="border-t border-border pt-4">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Historique récent</p>
                      <div className="space-y-2">
                        {vehicule.historiqueEntretiens.slice(0, 3).map((entretien, index) => (
                          <div key={index} className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                              <span className="text-foreground">{entretien.description}</span>
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground">
                              <span>{formatDate(entretien.date)}</span>
                              <span className="font-medium text-foreground">{entretien.cout}€</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              </section>

              {/* Financier */}
              <section>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Euro className="w-4 h-4 text-primary" />
                  Données financières
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <Card className="p-4 bg-secondary/30 border-border text-center">
                    <p className="text-2xl font-bold text-foreground">
                      {vehicule.coutEntretienTotal.toLocaleString("fr-FR")}€
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Coût entretien total</p>
                  </Card>
                  <Card className="p-4 bg-secondary/30 border-border text-center">
                    <p className="text-2xl font-bold text-success">
                      {vehicule.revenusLocation.toLocaleString("fr-FR")}€
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Revenus location</p>
                  </Card>
                  <Card className="p-4 bg-secondary/30 border-border text-center">
                    <div className="flex items-center justify-center gap-1">
                      <p className="text-2xl font-bold text-primary">{vehicule.rentabiliteVehicule}%</p>
                      <TrendingUp className="w-5 h-5 text-success" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Rentabilité</p>
                  </Card>
                </div>
              </section>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-border flex items-center justify-end gap-3 shrink-0">
              <Button variant="outline" onClick={onFermer}>
                Fermer
              </Button>
              <Button>Modifier le véhicule</Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function InfoItem({
  label,
  value,
  mono,
  capitalize,
  icon,
  className,
}: {
  label: string
  value: string
  mono?: boolean
  capitalize?: boolean
  icon?: React.ReactNode
  className?: string
}) {
  return (
    <div>
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p
        className={`text-sm font-medium text-foreground flex items-center gap-1.5 ${mono ? "font-mono" : ""} ${
          capitalize ? "capitalize" : ""
        } ${className || ""}`}
      >
        {icon}
        {value}
      </p>
    </div>
  )
}
