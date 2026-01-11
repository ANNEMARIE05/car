"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import type { StatutVehicule, TypeCarburant } from "@/data/vehicules"

interface FiltresVehiculesProps {
  filtreStatut: StatutVehicule | "tous"
  setFiltreStatut: (v: StatutVehicule | "tous") => void
  filtreCarburant: TypeCarburant | "tous"
  setFiltreCarburant: (v: TypeCarburant | "tous") => void
  onReinitialiser: () => void
}

const optionsStatut: { value: StatutVehicule | "tous"; label: string }[] = [
  { value: "tous", label: "Tous les statuts" },
  { value: "disponible", label: "Disponible" },
  { value: "en_location", label: "En location" },
  { value: "maintenance", label: "Maintenance" },
  { value: "hors_service", label: "Hors service" },
]

const optionsCarburant: { value: TypeCarburant | "tous"; label: string }[] = [
  { value: "tous", label: "Tous les carburants" },
  { value: "diesel", label: "Diesel" },
  { value: "essence", label: "Essence" },
  { value: "electrique", label: "Électrique" },
  { value: "hybride", label: "Hybride" },
]

export function FiltresVehicules({
  filtreStatut,
  setFiltreStatut,
  filtreCarburant,
  setFiltreCarburant,
  onReinitialiser,
}: FiltresVehiculesProps) {
  return (
    <Card className="p-4 bg-card border-border">
      <div className="flex flex-col sm:flex-row sm:items-end gap-4">
        <div className="flex-1 space-y-2">
          <Label className="text-sm font-medium text-foreground">Statut</Label>
          <div className="flex flex-wrap gap-2">
            {optionsStatut.map((option) => (
              <button
                key={option.value}
                onClick={() => setFiltreStatut(option.value)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  filtreStatut === option.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 space-y-2">
          <Label className="text-sm font-medium text-foreground">Type de carburant</Label>
          <div className="flex flex-wrap gap-2">
            {optionsCarburant.map((option) => (
              <button
                key={option.value}
                onClick={() => setFiltreCarburant(option.value)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  filtreCarburant === option.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <Button variant="outline" onClick={onReinitialiser} className="shrink-0 bg-transparent">
          Réinitialiser
        </Button>
      </div>
    </Card>
  )
}
