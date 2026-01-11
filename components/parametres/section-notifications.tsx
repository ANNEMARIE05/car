"use client"

import type React from "react"

import { useState } from "react"
import { Save, Bell, Mail, AlertTriangle, Car, FileText, Calendar } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

interface NotificationSetting {
  id: string
  label: string
  description: string
  icone: React.ElementType
  email: boolean
  dashboard: boolean
}

export function SectionNotifications() {
  const [parametres, setParametres] = useState<NotificationSetting[]>([
    {
      id: "assurance",
      label: "Expiration d'assurance",
      description: "Notification avant l'expiration de l'assurance d'un véhicule",
      icone: FileText,
      email: true,
      dashboard: true,
    },
    {
      id: "controle_technique",
      label: "Contrôle technique",
      description: "Rappel pour les contrôles techniques à effectuer",
      icone: Car,
      email: true,
      dashboard: true,
    },
    {
      id: "entretien",
      label: "Entretien prévu",
      description: "Notification quand un véhicule approche de son seuil d'entretien",
      icone: AlertTriangle,
      email: false,
      dashboard: true,
    },
    {
      id: "permis",
      label: "Expiration de permis",
      description: "Alerte avant l'expiration du permis d'un conducteur",
      icone: Calendar,
      email: true,
      dashboard: true,
    },
    {
      id: "nouveau_rapport",
      label: "Nouveau rapport disponible",
      description: "Notification quand un rapport mensuel est généré",
      icone: FileText,
      email: true,
      dashboard: false,
    },
  ])

  const [frequence, setFrequence] = useState("quotidien")

  const toggleSetting = (id: string, type: "email" | "dashboard") => {
    setParametres(parametres.map((p) => (p.id === id ? { ...p, [type]: !p[type] } : p)))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Sauvegarde:", { parametres, frequence })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Canaux de notification */}
      <Card className="p-6 border-border">
        <h2 className="text-lg font-semibold text-foreground mb-2">Canaux de notification</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Choisissez comment vous souhaitez recevoir les notifications
        </p>

        <div className="space-y-4">
          {parametres.map((param) => (
            <div key={param.id} className="flex items-start gap-4 p-4 rounded-lg bg-secondary/30 border border-border">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <param.icone className="w-5 h-5 text-primary" />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground">{param.label}</h3>
                <p className="text-sm text-muted-foreground">{param.description}</p>
              </div>

              <div className="flex items-center gap-6 shrink-0">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <Switch checked={param.email} onCheckedChange={() => toggleSetting(param.id, "email")} />
                </div>
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-muted-foreground" />
                  <Switch checked={param.dashboard} onCheckedChange={() => toggleSetting(param.id, "dashboard")} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </div>
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            <span>Dashboard</span>
          </div>
        </div>
      </Card>

      {/* Fréquence */}
      <Card className="p-6 border-border">
        <h2 className="text-lg font-semibold text-foreground mb-2">Fréquence des alertes</h2>
        <p className="text-sm text-muted-foreground mb-6">Définissez la fréquence des récapitulatifs par email</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { value: "temps_reel", label: "Temps réel", description: "Dès qu'une alerte se déclenche" },
            { value: "quotidien", label: "Quotidien", description: "Un récapitulatif par jour" },
            { value: "hebdomadaire", label: "Hebdomadaire", description: "Un récapitulatif par semaine" },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFrequence(option.value)}
              className={`p-4 rounded-lg border text-left transition-all ${
                frequence === option.value
                  ? "border-primary bg-primary/5"
                  : "border-border bg-secondary/30 hover:bg-secondary"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <div
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    frequence === option.value ? "border-primary" : "border-border"
                  }`}
                >
                  {frequence === option.value && <div className="w-2 h-2 rounded-full bg-primary" />}
                </div>
                <span className="font-medium text-foreground">{option.label}</span>
              </div>
              <p className="text-xs text-muted-foreground pl-6">{option.description}</p>
            </button>
          ))}
        </div>
      </Card>

      <div className="flex justify-end">
        <Button type="submit">
          <Save className="w-4 h-4 mr-2" />
          Enregistrer les modifications
        </Button>
      </div>
    </form>
  )
}
