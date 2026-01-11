"use client"

import type React from "react"

import { useState } from "react"
import { Upload, Save } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function SectionGeneraux() {
  const [formData, setFormData] = useState({
    nom_agence: "AutoFleet Pro",
    devise: "EUR",
    fuseau_horaire: "Europe/Paris",
    couleur_principale: "#1e3a5f",
  })

  const fuseauxHoraires = ["Europe/Paris", "Europe/London", "Europe/Berlin", "America/New_York", "Asia/Tokyo"]

  const devises = [
    { code: "EUR", symbole: "€", nom: "Euro" },
    { code: "USD", symbole: "$", nom: "Dollar US" },
    { code: "GBP", symbole: "£", nom: "Livre Sterling" },
    { code: "CHF", symbole: "Fr", nom: "Franc Suisse" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Logique de sauvegarde
    console.log("Sauvegarde:", formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="p-6 border-border">
        <h2 className="text-lg font-semibold text-foreground mb-6">Informations de l&apos;agence</h2>

        <div className="space-y-6">
          {/* Logo */}
          <div className="space-y-2">
            <Label>Logo de l&apos;agence</Label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center border-2 border-dashed border-border">
                <span className="text-2xl font-bold text-primary">AF</span>
              </div>
              <div>
                <Button type="button" variant="outline" size="sm" className="bg-transparent">
                  <Upload className="w-4 h-4 mr-2" />
                  Changer le logo
                </Button>
                <p className="text-xs text-muted-foreground mt-1">PNG, JPG. Max 2MB</p>
              </div>
            </div>
          </div>

          {/* Nom de l'agence */}
          <div className="space-y-2">
            <Label htmlFor="nom_agence">Nom de l&apos;agence</Label>
            <Input
              id="nom_agence"
              value={formData.nom_agence}
              onChange={(e) => setFormData({ ...formData, nom_agence: e.target.value })}
            />
          </div>

          {/* Couleur principale */}
          <div className="space-y-2">
            <Label htmlFor="couleur_principale">Couleur principale</Label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                id="couleur_principale"
                value={formData.couleur_principale}
                onChange={(e) => setFormData({ ...formData, couleur_principale: e.target.value })}
                className="w-12 h-10 rounded-lg cursor-pointer border border-input"
              />
              <Input
                value={formData.couleur_principale}
                onChange={(e) => setFormData({ ...formData, couleur_principale: e.target.value })}
                className="font-mono uppercase w-32"
              />
              <div className="h-10 flex-1 rounded-lg" style={{ backgroundColor: formData.couleur_principale }} />
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6 border-border">
        <h2 className="text-lg font-semibold text-foreground mb-6">Localisation & Devise</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Devise */}
          <div className="space-y-2">
            <Label htmlFor="devise">Devise</Label>
            <select
              id="devise"
              value={formData.devise}
              onChange={(e) => setFormData({ ...formData, devise: e.target.value })}
              className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
            >
              {devises.map((d) => (
                <option key={d.code} value={d.code}>
                  {d.symbole} - {d.nom} ({d.code})
                </option>
              ))}
            </select>
          </div>

          {/* Fuseau horaire */}
          <div className="space-y-2">
            <Label htmlFor="fuseau_horaire">Fuseau horaire</Label>
            <select
              id="fuseau_horaire"
              value={formData.fuseau_horaire}
              onChange={(e) => setFormData({ ...formData, fuseau_horaire: e.target.value })}
              className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
            >
              {fuseauxHoraires.map((fh) => (
                <option key={fh} value={fh}>
                  {fh}
                </option>
              ))}
            </select>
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
