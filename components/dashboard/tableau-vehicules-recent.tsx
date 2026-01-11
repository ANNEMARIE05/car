"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Fuel, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { vehicules } from "@/data/vehicules"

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

export function TableauVehiculesRecent() {
  const vehiculesRecents = vehicules.slice(0, 5)

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <CardTitle className="text-base font-semibold text-foreground">Véhicules récents</CardTitle>
        <Link href="/dashboard/vehicules">
          <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
            Voir tout
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-2">
                  Véhicule
                </th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-2 hidden sm:table-cell">
                  Carburant
                </th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-2 hidden md:table-cell">
                  Localisation
                </th>
                <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-2">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody>
              {vehiculesRecents.map((vehicule, index) => (
                <motion.tr
                  key={vehicule.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors"
                >
                  <td className="py-3 px-2">
                    <div>
                      <p className="text-sm font-medium text-foreground">{vehicule.marqueModele}</p>
                      <p className="text-xs text-muted-foreground">{vehicule.immatriculation}</p>
                    </div>
                  </td>
                  <td className="py-3 px-2 hidden sm:table-cell">
                    <div className="flex items-center gap-1.5">
                      <Fuel className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-sm text-foreground capitalize">{vehicule.typeCarburant}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2 hidden md:table-cell">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-sm text-foreground truncate max-w-[150px]">
                        {vehicule.localisationActuelle}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        statutStyles[vehicule.statutVehicule]
                      }`}
                    >
                      {statutLabels[vehicule.statutVehicule]}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
