"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Conducteur } from "@/data/conducteurs"

interface ModalEditionConducteurProps {
  conducteur: Conducteur | null
  ouvert: boolean
  onFermer: () => void
}

export function ModalEditionConducteur({ conducteur, ouvert, onFermer }: ModalEditionConducteurProps) {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
    numero_permis: "",
    date_expiration_permis: "",
    type_conducteur: "interne",
    statut_conducteur: "actif",
  })

  useEffect(() => {
    if (conducteur) {
      setFormData({
        nom: conducteur.nom,
        prenom: conducteur.prenom,
        telephone: conducteur.telephone,
        email: conducteur.email,
        numero_permis: conducteur.numero_permis,
        date_expiration_permis: conducteur.date_expiration_permis,
        type_conducteur: conducteur.type_conducteur,
        statut_conducteur: conducteur.statut_conducteur,
      })
    } else {
      setFormData({
        nom: "",
        prenom: "",
        telephone: "",
        email: "",
        numero_permis: "",
        date_expiration_permis: "",
        type_conducteur: "interne",
        statut_conducteur: "actif",
      })
    }
  }, [conducteur])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Logique de sauvegarde
    onFermer()
  }

  return (
    <AnimatePresence>
      {ouvert && (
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
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-lg sm:max-h-[90vh] bg-card rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between shrink-0">
              <h2 className="text-lg font-bold text-foreground">
                {conducteur ? "Modifier le conducteur" : "Ajouter un conducteur"}
              </h2>
              <Button variant="ghost" size="icon" onClick={onFermer}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="prenom">Prénom</Label>
                  <Input
                    id="prenom"
                    value={formData.prenom}
                    onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nom">Nom</Label>
                  <Input
                    id="nom"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="telephone">Téléphone</Label>
                <Input
                  id="telephone"
                  type="tel"
                  value={formData.telephone}
                  onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="numero_permis">Numéro de permis</Label>
                <Input
                  id="numero_permis"
                  value={formData.numero_permis}
                  onChange={(e) => setFormData({ ...formData, numero_permis: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date_expiration_permis">Date d&apos;expiration du permis</Label>
                <Input
                  id="date_expiration_permis"
                  type="date"
                  value={formData.date_expiration_permis}
                  onChange={(e) => setFormData({ ...formData, date_expiration_permis: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type_conducteur">Type</Label>
                  <select
                    id="type_conducteur"
                    value={formData.type_conducteur}
                    onChange={(e) => setFormData({ ...formData, type_conducteur: e.target.value })}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  >
                    <option value="interne">Interne</option>
                    <option value="externe">Externe</option>
                    <option value="occasionnel">Occasionnel</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="statut_conducteur">Statut</Label>
                  <select
                    id="statut_conducteur"
                    value={formData.statut_conducteur}
                    onChange={(e) => setFormData({ ...formData, statut_conducteur: e.target.value })}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  >
                    <option value="actif">Actif</option>
                    <option value="inactif">Inactif</option>
                    <option value="suspendu">Suspendu</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Documents</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">Glissez vos fichiers ici ou cliquez pour sélectionner</p>
                </div>
              </div>
            </form>

            {/* Footer */}
            <div className="p-4 border-t border-border flex items-center justify-end gap-3 shrink-0">
              <Button type="button" variant="outline" onClick={onFermer}>
                Annuler
              </Button>
              <Button type="submit" onClick={handleSubmit}>
                {conducteur ? "Enregistrer" : "Ajouter"}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
