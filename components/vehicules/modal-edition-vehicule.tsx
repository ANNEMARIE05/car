"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Car, Save, Fuel, MapPin, Euro, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import type { Vehicule, StatutVehicule, TypeCarburant, EtatCarrosserie } from "@/data/vehicules"

interface ModalEditionVehiculeProps {
  vehicule: Vehicule | null
  ouvert: boolean
  onFermer: () => void
  onSauvegarder: (vehicule: Vehicule) => void
}

const statutOptions: { value: StatutVehicule; label: string }[] = [
  { value: "disponible", label: "Disponible" },
  { value: "en_location", label: "En location" },
  { value: "maintenance", label: "En maintenance" },
  { value: "hors_service", label: "Hors service" },
]

const carburantOptions: { value: TypeCarburant; label: string }[] = [
  { value: "essence", label: "Essence" },
  { value: "diesel", label: "Diesel" },
  { value: "electrique", label: "Électrique" },
  { value: "hybride", label: "Hybride" },
]

const etatOptions: { value: EtatCarrosserie; label: string }[] = [
  { value: "excellent", label: "Excellent" },
  { value: "bon", label: "Bon" },
  { value: "moyen", label: "Moyen" },
  { value: "mauvais", label: "Mauvais" },
]

export function ModalEditionVehicule({ vehicule, ouvert, onFermer, onSauvegarder }: ModalEditionVehiculeProps) {
  const estCreation = !vehicule

  const [formData, setFormData] = useState<Partial<Vehicule>>({
    immatriculation: "",
    marqueModele: "",
    numeroChassis: "",
    typeCarburant: "diesel",
    dateMiseCirculation: "",
    kilometrageActuel: 0,
    assuranceInfo: "",
    echeanceAssurance: "",
    controleTechnique: "",
    vignetteTaxe: "",
    statutVehicule: "disponible",
    localisationActuelle: "",
    niveauCarburant: 100,
    etatCarrosserie: "excellent",
    prochainEntretienDate: "",
    prochainEntretienKm: 0,
    coutEntretienTotal: 0,
    revenusLocation: 0,
    rentabiliteVehicule: 0,
  })

  const [ongletActif, setOngletActif] = useState<"identite" | "administratif" | "etat" | "financier">("identite")

  useEffect(() => {
    if (vehicule) {
      setFormData(vehicule)
    } else {
      setFormData({
        immatriculation: "",
        marqueModele: "",
        numeroChassis: "",
        typeCarburant: "diesel",
        dateMiseCirculation: "",
        kilometrageActuel: 0,
        assuranceInfo: "",
        echeanceAssurance: "",
        controleTechnique: "",
        vignetteTaxe: "",
        statutVehicule: "disponible",
        localisationActuelle: "",
        niveauCarburant: 100,
        etatCarrosserie: "excellent",
        prochainEntretienDate: "",
        prochainEntretienKm: 0,
        coutEntretienTotal: 0,
        revenusLocation: 0,
        rentabiliteVehicule: 0,
      })
    }
    setOngletActif("identite")
  }, [vehicule, ouvert])

  const handleChange = (field: keyof Vehicule, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    const nouveauVehicule: Vehicule = {
      id: vehicule?.id || `v${Date.now()}`,
      immatriculation: formData.immatriculation || "",
      marqueModele: formData.marqueModele || "",
      numeroChassis: formData.numeroChassis || "",
      typeCarburant: formData.typeCarburant || "diesel",
      dateMiseCirculation: formData.dateMiseCirculation || "",
      kilometrageActuel: formData.kilometrageActuel || 0,
      assuranceInfo: formData.assuranceInfo || "",
      echeanceAssurance: formData.echeanceAssurance || "",
      controleTechnique: formData.controleTechnique || "",
      vignetteTaxe: formData.vignetteTaxe || "",
      statutVehicule: formData.statutVehicule || "disponible",
      localisationActuelle: formData.localisationActuelle || "",
      niveauCarburant: formData.niveauCarburant || 100,
      etatCarrosserie: formData.etatCarrosserie || "excellent",
      historiqueEntretiens: vehicule?.historiqueEntretiens || [],
      prochainEntretienDate: formData.prochainEntretienDate || "",
      prochainEntretienKm: formData.prochainEntretienKm || 0,
      coutEntretienTotal: formData.coutEntretienTotal || 0,
      revenusLocation: formData.revenusLocation || 0,
      rentabiliteVehicule: formData.rentabiliteVehicule || 0,
    }
    onSauvegarder(nouveauVehicule)
  }

  const onglets = [
    { id: "identite" as const, label: "Identité", icone: Car },
    { id: "administratif" as const, label: "Administratif", icone: FileText },
    { id: "etat" as const, label: "État", icone: Fuel },
    { id: "financier" as const, label: "Financier", icone: Euro },
  ]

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
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[85vh] bg-card rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Car className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">
                    {estCreation ? "Nouveau véhicule" : "Modifier le véhicule"}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {estCreation ? "Ajoutez un nouveau véhicule à la flotte" : formData.immatriculation}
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

            {/* Tabs */}
            <div className="flex border-b border-border px-6 shrink-0">
              {onglets.map((onglet) => (
                <button
                  key={onglet.id}
                  onClick={() => setOngletActif(onglet.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    ongletActif === onglet.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <onglet.icone className="w-4 h-4" />
                  {onglet.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {ongletActif === "identite" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="immatriculation">Immatriculation *</Label>
                      <Input
                        id="immatriculation"
                        value={formData.immatriculation}
                        onChange={(e) => handleChange("immatriculation", e.target.value)}
                        placeholder="AB-123-CD"
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="marqueModele">Marque / Modèle *</Label>
                      <Input
                        id="marqueModele"
                        value={formData.marqueModele}
                        onChange={(e) => handleChange("marqueModele", e.target.value)}
                        placeholder="Peugeot 3008"
                        className="mt-1.5"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="numeroChassis">Numéro de châssis (VIN)</Label>
                    <Input
                      id="numeroChassis"
                      value={formData.numeroChassis}
                      onChange={(e) => handleChange("numeroChassis", e.target.value)}
                      placeholder="VF3MJEHZRJS123456"
                      className="mt-1.5"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="typeCarburant">Type de carburant</Label>
                      <select
                        id="typeCarburant"
                        value={formData.typeCarburant}
                        onChange={(e) => handleChange("typeCarburant", e.target.value)}
                        className="w-full mt-1.5 h-10 px-3 rounded-md border border-input bg-background text-sm"
                      >
                        {carburantOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="dateMiseCirculation">Date de mise en circulation</Label>
                      <Input
                        id="dateMiseCirculation"
                        type="date"
                        value={formData.dateMiseCirculation}
                        onChange={(e) => handleChange("dateMiseCirculation", e.target.value)}
                        className="mt-1.5"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="kilometrageActuel">Kilométrage actuel</Label>
                    <Input
                      id="kilometrageActuel"
                      type="number"
                      value={formData.kilometrageActuel}
                      onChange={(e) => handleChange("kilometrageActuel", Number.parseInt(e.target.value) || 0)}
                      placeholder="45000"
                      className="mt-1.5"
                    />
                  </div>
                </div>
              )}

              {ongletActif === "administratif" && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="assuranceInfo">Assurance</Label>
                    <Input
                      id="assuranceInfo"
                      value={formData.assuranceInfo}
                      onChange={(e) => handleChange("assuranceInfo", e.target.value)}
                      placeholder="AXA Premium"
                      className="mt-1.5"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="echeanceAssurance">Échéance assurance</Label>
                      <Input
                        id="echeanceAssurance"
                        type="date"
                        value={formData.echeanceAssurance}
                        onChange={(e) => handleChange("echeanceAssurance", e.target.value)}
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="controleTechnique">Contrôle technique</Label>
                      <Input
                        id="controleTechnique"
                        type="date"
                        value={formData.controleTechnique}
                        onChange={(e) => handleChange("controleTechnique", e.target.value)}
                        className="mt-1.5"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="vignetteTaxe">Vignette / Taxe</Label>
                    <Input
                      id="vignetteTaxe"
                      type="date"
                      value={formData.vignetteTaxe}
                      onChange={(e) => handleChange("vignetteTaxe", e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                </div>
              )}

              {ongletActif === "etat" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="statutVehicule">Statut</Label>
                      <select
                        id="statutVehicule"
                        value={formData.statutVehicule}
                        onChange={(e) => handleChange("statutVehicule", e.target.value)}
                        className="w-full mt-1.5 h-10 px-3 rounded-md border border-input bg-background text-sm"
                      >
                        {statutOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="etatCarrosserie">État carrosserie</Label>
                      <select
                        id="etatCarrosserie"
                        value={formData.etatCarrosserie}
                        onChange={(e) => handleChange("etatCarrosserie", e.target.value)}
                        className="w-full mt-1.5 h-10 px-3 rounded-md border border-input bg-background text-sm"
                      >
                        {etatOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="localisationActuelle">Localisation actuelle</Label>
                    <div className="relative mt-1.5">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="localisationActuelle"
                        value={formData.localisationActuelle}
                        onChange={(e) => handleChange("localisationActuelle", e.target.value)}
                        placeholder="Paris 8ème"
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="niveauCarburant">Niveau de carburant (%)</Label>
                    <Input
                      id="niveauCarburant"
                      type="number"
                      min="0"
                      max="100"
                      value={formData.niveauCarburant}
                      onChange={(e) => handleChange("niveauCarburant", Number.parseInt(e.target.value) || 0)}
                      className="mt-1.5"
                    />
                  </div>

                  <Card className="p-4 bg-secondary/30">
                    <h4 className="text-sm font-medium text-foreground mb-3">Prochain entretien</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="prochainEntretienDate">Date prévue</Label>
                        <Input
                          id="prochainEntretienDate"
                          type="date"
                          value={formData.prochainEntretienDate}
                          onChange={(e) => handleChange("prochainEntretienDate", e.target.value)}
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="prochainEntretienKm">Kilométrage prévu</Label>
                        <Input
                          id="prochainEntretienKm"
                          type="number"
                          value={formData.prochainEntretienKm}
                          onChange={(e) => handleChange("prochainEntretienKm", Number.parseInt(e.target.value) || 0)}
                          className="mt-1.5"
                        />
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {ongletActif === "financier" && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="coutEntretienTotal">Coût entretien total (€)</Label>
                    <Input
                      id="coutEntretienTotal"
                      type="number"
                      value={formData.coutEntretienTotal}
                      onChange={(e) => handleChange("coutEntretienTotal", Number.parseInt(e.target.value) || 0)}
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="revenusLocation">Revenus location (€)</Label>
                    <Input
                      id="revenusLocation"
                      type="number"
                      value={formData.revenusLocation}
                      onChange={(e) => handleChange("revenusLocation", Number.parseInt(e.target.value) || 0)}
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="rentabiliteVehicule">Rentabilité (%)</Label>
                    <Input
                      id="rentabiliteVehicule"
                      type="number"
                      min="0"
                      max="100"
                      value={formData.rentabiliteVehicule}
                      onChange={(e) => handleChange("rentabiliteVehicule", Number.parseInt(e.target.value) || 0)}
                      className="mt-1.5"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-border shrink-0">
              <Button variant="outline" onClick={onFermer}>
                Annuler
              </Button>
              <Button onClick={handleSubmit} className="gap-2">
                <Save className="w-4 h-4" />
                {estCreation ? "Créer le véhicule" : "Enregistrer"}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
