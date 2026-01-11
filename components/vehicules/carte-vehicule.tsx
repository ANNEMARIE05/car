"use client"

import { motion } from "framer-motion"
import { Fuel, MapPin, Gauge, Calendar, Eye, Edit, MoreHorizontal } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Vehicule } from "@/data/vehicules"

interface CarteVehiculeProps {
  vehicule: Vehicule
  onVoir: () => void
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

const carburantIcons: Record<string, string> = {
  diesel: "Diesel",
  essence: "Essence",
  electrique: "Électrique",
  hybride: "Hybride",
}

export function CarteVehicule({ vehicule, onVoir }: CarteVehiculeProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card className="overflow-hidden bg-card border-border hover:shadow-lg transition-shadow">
        {/* Image placeholder */}
        <div className="relative h-40 bg-secondary">
          <img
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=200&fit=crop"
            alt={vehicule.marqueModele}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3">
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-medium border ${statutStyles[vehicule.statutVehicule]}`}
            >
              {statutLabels[vehicule.statutVehicule]}
            </span>
          </div>
          <div className="absolute top-3 right-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="h-8 w-8 bg-card/80 backdrop-blur-sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onVoir}>
                  <Eye className="w-4 h-4 mr-2" />
                  Voir détails
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Edit className="w-4 h-4 mr-2" />
                  Modifier
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          <div>
            <h3 className="font-semibold text-foreground text-lg">{vehicule.marqueModele}</h3>
            <p className="text-sm text-muted-foreground font-mono">{vehicule.immatriculation}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Fuel className="w-4 h-4" />
              <span>{carburantIcons[vehicule.typeCarburant]}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Gauge className="w-4 h-4" />
              <span>{vehicule.kilometrageActuel.toLocaleString("fr-FR")} km</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground col-span-2">
              <MapPin className="w-4 h-4" />
              <span className="truncate">{vehicule.localisationActuelle}</span>
            </div>
          </div>

          {/* Fuel level indicator */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Niveau carburant</span>
              <span className="font-medium text-foreground">{vehicule.niveauCarburant}%</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${vehicule.niveauCarburant}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`h-full rounded-full ${
                  vehicule.niveauCarburant > 50
                    ? "bg-success"
                    : vehicule.niveauCarburant > 20
                      ? "bg-warning"
                      : "bg-destructive"
                }`}
              />
            </div>
          </div>

          {/* Driver info if rented */}
          {vehicule.conducteurActuel && (
            <div className="pt-3 border-t border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xs font-medium text-primary">
                      {vehicule.conducteurActuel
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <span className="text-sm text-foreground">{vehicule.conducteurActuel}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  <span>
                    {vehicule.dateFinPrevue
                      ? new Date(vehicule.dateFinPrevue).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "short",
                        })
                      : "-"}
                  </span>
                </div>
              </div>
            </div>
          )}

          <Button variant="outline" className="w-full bg-transparent" onClick={onVoir}>
            Voir les détails
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}
