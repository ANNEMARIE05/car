"use client"

import type React from "react"

import { useState } from "react"
import { Plus, X, Save } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function SectionVehicules() {
  const [typesCarburant, setTypesCarburant] = useState(["Essence", "Diesel", "Électrique", "Hybride"])

  const [statutsVehicule, setStatutsVehicule] = useState(["Disponible", "En location", "Maintenance", "Hors service"])

  const [seuils, setSeuils] = useState({
    seuil_entretien_km: 15000,
    seuil_assurance_jours: 30,
  })

  const [nouveauType, setNouveauType] = useState("")
  const [nouveauStatut, setNouveauStatut] = useState("")

  const ajouterType = () => {
    if (nouveauType.trim() && !typesCarburant.includes(nouveauType.trim())) {
      setTypesCarburant([...typesCarburant, nouveauType.trim()])
      setNouveauType("")
    }
  }

  const supprimerType = (type: string) => {
    setTypesCarburant(typesCarburant.filter((t) => t !== type))
  }

  const ajouterStatut = () => {
    if (nouveauStatut.trim() && !statutsVehicule.includes(nouveauStatut.trim())) {
      setStatutsVehicule([...statutsVehicule, nouveauStatut.trim()])
      setNouveauStatut("")
    }
  }

  const supprimerStatut = (statut: string) => {
    setStatutsVehicule(statutsVehicule.filter((s) => s !== statut))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Sauvegarde:", { typesCarburant, statutsVehicule, seuils })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Types de carburant */}
      <Card className="p-6 border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">Types de carburant</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Définissez les types de carburant disponibles pour vos véhicules
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {typesCarburant.map((type) => (
            <span
              key={type}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-secondary text-foreground"
            >
              {type}
              <button
                type="button"
                onClick={() => supprimerType(type)}
                className="p-0.5 hover:bg-destructive/20 rounded-full transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="Nouveau type de carburant"
            value={nouveauType}
            onChange={(e) => setNouveauType(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), ajouterType())}
            className="max-w-xs"
          />
          <Button type="button" variant="outline" onClick={ajouterType} className="bg-transparent">
            <Plus className="w-4 h-4 mr-1.5" />
            Ajouter
          </Button>
        </div>
      </Card>

      {/* Statuts de véhicule */}
      <Card className="p-6 border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">Statuts de véhicule</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Configurez les différents statuts possibles pour vos véhicules
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {statutsVehicule.map((statut) => (
            <span
              key={statut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-primary/10 text-primary"
            >
              {statut}
              <button
                type="button"
                onClick={() => supprimerStatut(statut)}
                className="p-0.5 hover:bg-destructive/20 rounded-full transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="Nouveau statut"
            value={nouveauStatut}
            onChange={(e) => setNouveauStatut(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), ajouterStatut())}
            className="max-w-xs"
          />
          <Button type="button" variant="outline" onClick={ajouterStatut} className="bg-transparent">
            <Plus className="w-4 h-4 mr-1.5" />
            Ajouter
          </Button>
        </div>
      </Card>

      {/* Seuils d'alerte */}
      <Card className="p-6 border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">Seuils d&apos;alerte</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Configurez les seuils pour déclencher des alertes automatiques
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="seuil_entretien_km">Seuil d&apos;entretien (km)</Label>
            <Input
              id="seuil_entretien_km"
              type="number"
              value={seuils.seuil_entretien_km}
              onChange={(e) => setSeuils({ ...seuils, seuil_entretien_km: Number(e.target.value) })}
            />
            <p className="text-xs text-muted-foreground">
              Alerte déclenchée quand le kilométrage s&apos;approche de ce seuil
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="seuil_assurance_jours">Seuil d&apos;assurance (jours)</Label>
            <Input
              id="seuil_assurance_jours"
              type="number"
              value={seuils.seuil_assurance_jours}
              onChange={(e) => setSeuils({ ...seuils, seuil_assurance_jours: Number(e.target.value) })}
            />
            <p className="text-xs text-muted-foreground">
              Alerte déclenchée X jours avant l&apos;expiration de l&apos;assurance
            </p>
          </div>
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
