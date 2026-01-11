"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Settings, Building2, Car, Users, Bell } from "lucide-react"
import { Card } from "@/components/ui/card"
import { SectionGeneraux } from "./section-generaux"
import { SectionVehicules } from "./section-vehicules"
import { SectionUtilisateurs } from "./section-utilisateurs"
import { SectionNotifications } from "./section-notifications"

type OngletParametres = "generaux" | "vehicules" | "utilisateurs" | "notifications"

const onglets = [
  { id: "generaux" as const, label: "Général", icone: Building2, description: "Paramètres de l'agence" },
  { id: "vehicules" as const, label: "Véhicules", icone: Car, description: "Configuration des véhicules" },
  { id: "utilisateurs" as const, label: "Utilisateurs", icone: Users, description: "Rôles et permissions" },
  { id: "notifications" as const, label: "Notifications", icone: Bell, description: "Alertes et emails" },
]

export function ParametresContent() {
  const [ongletActif, setOngletActif] = useState<OngletParametres>("generaux")

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Settings className="w-6 h-6 text-primary" />
          Paramètres
        </h1>
        <p className="text-muted-foreground text-sm mt-1">Configurez les paramètres de votre agence</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Navigation latérale */}
        <Card className="lg:w-72 shrink-0 p-2 bg-card border-border h-fit">
          <nav className="space-y-1">
            {onglets.map((onglet) => {
              const estActif = ongletActif === onglet.id
              return (
                <button
                  key={onglet.id}
                  onClick={() => setOngletActif(onglet.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-left ${
                    estActif
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <onglet.icone className="w-5 h-5 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-medium text-sm">{onglet.label}</p>
                    <p
                      className={`text-xs truncate ${estActif ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                    >
                      {onglet.description}
                    </p>
                  </div>
                </button>
              )
            })}
          </nav>
        </Card>

        {/* Contenu */}
        <div className="flex-1 min-w-0">
          <motion.div
            key={ongletActif}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            {ongletActif === "generaux" && <SectionGeneraux />}
            {ongletActif === "vehicules" && <SectionVehicules />}
            {ongletActif === "utilisateurs" && <SectionUtilisateurs />}
            {ongletActif === "notifications" && <SectionNotifications />}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
