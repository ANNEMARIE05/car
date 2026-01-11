"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Wrench, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { Maintenance, TypeEntretien, StatutMaintenance } from "@/data/maintenance"
import { vehicules } from "@/data/vehicules"

interface ModalEditionMaintenanceProps {
  maintenance: Maintenance | null
  ouvert: boolean
  onFermer: () => void
}

const typeEntretienOptions: { value: TypeEntretien; label: string }[] = [
  { value: "vidange", label: "Vidange" },
  { value: "revision", label: "Révision" },
  { value: "freins", label: "Freins" },
  { value: "pneus", label: "Pneus" },
  { value: "climatisation", label: "Climatisation" },
  { value: "distribution", label: "Distribution" },
  { value: "carrosserie", label: "Carrosserie" },
  { value: "autre", label: "Autre" },
]

const statutOptions: { value: StatutMaintenance; label: string }[] = [
  { value: "planifiee", label: "Planifiée" },
  { value: "en_cours", label: "En cours" },
  { value: "terminee", label: "Terminée" },
  { value: "annulee", label: "Annulée" },
  { value: "en_retard", label: "En retard" },
]

export function ModalEditionMaintenance({ maintenance, ouvert, onFermer }: ModalEditionMaintenanceProps) {
  const estCreation = !maintenance

  const [formData, setFormData] = useState({
    vehicule_id: "",
    type_entretien: "vidange" as TypeEntretien,
    description_entretien: "",
    statut_maintenance: "planifiee" as StatutMaintenance,
    date_prevue: "",
    kilometrage_prevu: 0,
    cout_estime: 0,
    garage: "",
    responsable: "",
    temps_immobilisation: 1,
    notifier_avant_jours: 7,
    notifier_avant_km: 500,
  })

  useEffect(() => {
    if (maintenance) {
      setFormData({
        vehicule_id: maintenance.vehicule_id,
        type_entretien: maintenance.type_entretien,
        description_entretien: maintenance.description_entretien,
        statut_maintenance: maintenance.statut_maintenance,
        date_prevue: maintenance.date_prevue,
        kilometrage_prevu: maintenance.kilometrage_prevu,
        cout_estime: maintenance.cout_estime,
        garage: maintenance.garage,
        responsable: maintenance.responsable,
        temps_immobilisation: maintenance.temps_immobilisation,
        notifier_avant_jours: maintenance.notifier_avant_jours,
        notifier_avant_km: maintenance.notifier_avant_km,
      })
    } else {
      setFormData({
        vehicule_id: "",
        type_entretien: "vidange",
        description_entretien: "",
        statut_maintenance: "planifiee",
        date_prevue: "",
        kilometrage_prevu: 0,
        cout_estime: 0,
        garage: "",
        responsable: "",
        temps_immobilisation: 1,
        notifier_avant_jours: 7,
        notifier_avant_km: 500,
      })
    }
  }, [maintenance, ouvert])

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    // Logique de sauvegarde
    console.log("Sauvegarde:", formData)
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
            transition={{ duration: 0.3 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-xl md:max-h-[85vh] bg-card rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Wrench className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">
                    {estCreation ? "Planifier un entretien" : "Modifier l'entretien"}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {estCreation ? "Créez une nouvelle maintenance" : maintenance?.reference_maintenance}
                  </p>
                </div>
              </div>
              <button
                onClick={onFermer}
                className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div>
                <Label htmlFor="vehicule_id">Véhicule *</Label>
                <select
                  id="vehicule_id"
                  value={formData.vehicule_id}
                  onChange={(e) => handleChange("vehicule_id", e.target.value)}
                  className="w-full mt-1.5 h-10 px-3 rounded-md border border-input bg-background text-sm"
                >
                  <option value="">Sélectionner un véhicule</option>
                  {vehicules.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.immatriculation} - {v.marqueModele}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type_entretien">Type d&apos;entretien</Label>
                  <select
                    id="type_entretien"
                    value={formData.type_entretien}
                    onChange={(e) => handleChange("type_entretien", e.target.value)}
                    className="w-full mt-1.5 h-10 px-3 rounded-md border border-input bg-background text-sm"
                  >
                    {typeEntretienOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="statut_maintenance">Statut</Label>
                  <select
                    id="statut_maintenance"
                    value={formData.statut_maintenance}
                    onChange={(e) => handleChange("statut_maintenance", e.target.value)}
                    className="w-full mt-1.5 h-10 px-3 rounded-md border border-input bg-background text-sm"
                  >
                    {statutOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="description_entretien">Description</Label>
                <Textarea
                  id="description_entretien"
                  value={formData.description_entretien}
                  onChange={(e) => handleChange("description_entretien", e.target.value)}
                  placeholder="Décrivez l'entretien à effectuer..."
                  className="mt-1.5"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date_prevue">Date prévue *</Label>
                  <Input
                    id="date_prevue"
                    type="date"
                    value={formData.date_prevue}
                    onChange={(e) => handleChange("date_prevue", e.target.value)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="kilometrage_prevu">Kilométrage prévu</Label>
                  <Input
                    id="kilometrage_prevu"
                    type="number"
                    value={formData.kilometrage_prevu}
                    onChange={(e) => handleChange("kilometrage_prevu", Number.parseInt(e.target.value) || 0)}
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cout_estime">Coût estimé (€)</Label>
                  <Input
                    id="cout_estime"
                    type="number"
                    value={formData.cout_estime}
                    onChange={(e) => handleChange("cout_estime", Number.parseInt(e.target.value) || 0)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="temps_immobilisation">Jours d&apos;immobilisation</Label>
                  <Input
                    id="temps_immobilisation"
                    type="number"
                    min="1"
                    value={formData.temps_immobilisation}
                    onChange={(e) => handleChange("temps_immobilisation", Number.parseInt(e.target.value) || 1)}
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="garage">Garage</Label>
                  <Input
                    id="garage"
                    value={formData.garage}
                    onChange={(e) => handleChange("garage", e.target.value)}
                    placeholder="Nom du garage"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="responsable">Responsable</Label>
                  <Input
                    id="responsable"
                    value={formData.responsable}
                    onChange={(e) => handleChange("responsable", e.target.value)}
                    placeholder="Nom du responsable"
                    className="mt-1.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 bg-secondary/30 rounded-lg">
                <div>
                  <Label htmlFor="notifier_avant_jours">Notifier avant (jours)</Label>
                  <Input
                    id="notifier_avant_jours"
                    type="number"
                    min="1"
                    value={formData.notifier_avant_jours}
                    onChange={(e) => handleChange("notifier_avant_jours", Number.parseInt(e.target.value) || 7)}
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label htmlFor="notifier_avant_km">Notifier avant (km)</Label>
                  <Input
                    id="notifier_avant_km"
                    type="number"
                    min="0"
                    value={formData.notifier_avant_km}
                    onChange={(e) => handleChange("notifier_avant_km", Number.parseInt(e.target.value) || 0)}
                    className="mt-1.5"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-border shrink-0">
              <Button variant="outline" onClick={onFermer}>
                Annuler
              </Button>
              <Button onClick={handleSubmit} className="gap-2">
                <Save className="w-4 h-4" />
                {estCreation ? "Planifier" : "Enregistrer"}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
