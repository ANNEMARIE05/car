"use client"

import { motion } from "framer-motion"
import { Eye, Edit, Trash2, MoreHorizontal, Fuel, MapPin } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Vehicule } from "@/data/vehicules"

interface TableauVehiculesProps {
  vehicules: Vehicule[]
  onVoir: (vehicule: Vehicule) => void
}

const statutStyles = {
  disponible: "bg-success/10 text-success",
  en_location: "bg-primary/10 text-primary",
  maintenance: "bg-warning/10 text-warning-foreground",
  hors_service: "bg-destructive/10 text-destructive",
}

const statutLabels = {
  disponible: "Disponible",
  en_location: "En location",
  maintenance: "Maintenance",
  hors_service: "Hors service",
}

export function TableauVehicules({ vehicules, onVoir }: TableauVehiculesProps) {
  return (
    <Card className="bg-card border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-secondary/50">
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-4 px-4">
                Véhicule
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-4 px-4">
                Immatriculation
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-4 px-4 hidden md:table-cell">
                Carburant
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-4 px-4 hidden lg:table-cell">
                Kilométrage
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-4 px-4 hidden xl:table-cell">
                Localisation
              </th>
              <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-4 px-4">
                Statut
              </th>
              <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider py-4 px-4">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {vehicules.map((vehicule, index) => (
              <motion.tr
                key={vehicule.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-secondary overflow-hidden shrink-0">
                      <img
                        src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=80&h=80&fit=crop"
                        alt={vehicule.marqueModele}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="font-medium text-foreground">{vehicule.marqueModele}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="font-mono text-sm text-foreground">{vehicule.immatriculation}</span>
                </td>
                <td className="py-4 px-4 hidden md:table-cell">
                  <div className="flex items-center gap-1.5">
                    <Fuel className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-sm text-foreground capitalize">{vehicule.typeCarburant}</span>
                  </div>
                </td>
                <td className="py-4 px-4 hidden lg:table-cell">
                  <span className="text-sm text-foreground">
                    {vehicule.kilometrageActuel.toLocaleString("fr-FR")} km
                  </span>
                </td>
                <td className="py-4 px-4 hidden xl:table-cell">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-sm text-foreground truncate max-w-[150px]">
                      {vehicule.localisationActuelle}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      statutStyles[vehicule.statutVehicule]
                    }`}
                  >
                    {statutLabels[vehicule.statutVehicule]}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onVoir(vehicule)}>
                        <Eye className="w-4 h-4 mr-2" />
                        Voir détails
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="w-4 h-4 mr-2" />
                        Modifier
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Supprimer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
