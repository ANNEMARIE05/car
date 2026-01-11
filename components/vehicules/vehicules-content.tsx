"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Filter, Plus, Grid, List, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CarteVehicule } from "@/components/vehicules/carte-vehicule"
import { TableauVehicules } from "@/components/vehicules/tableau-vehicules"
import { FiltresVehicules } from "@/components/vehicules/filtres-vehicules"
import { ModalVehicule } from "@/components/vehicules/modal-vehicule"
import { ModalEditionVehicule } from "@/components/vehicules/modal-edition-vehicule"
import {
  vehicules as vehiculesInitiaux,
  type Vehicule,
  type StatutVehicule,
  type TypeCarburant,
} from "@/data/vehicules"

export function VehiculesContent() {
  const [recherche, setRecherche] = useState("")
  const [vueGrille, setVueGrille] = useState(true)
  const [filtresOuverts, setFiltresOuverts] = useState(false)
  const [filtreStatut, setFiltreStatut] = useState<StatutVehicule | "tous">("tous")
  const [filtreCarburant, setFiltreCarburant] = useState<TypeCarburant | "tous">("tous")
  const [vehiculeSelectionne, setVehiculeSelectionne] = useState<Vehicule | null>(null)
  const [vehicules, setVehicules] = useState<Vehicule[]>(vehiculesInitiaux)
  const [modalEdition, setModalEdition] = useState(false)
  const [vehiculeEdite, setVehiculeEdite] = useState<Vehicule | null>(null)

  const vehiculesFiltres = useMemo(() => {
    return vehicules.filter((v) => {
      const correspondRecherche =
        v.marqueModele.toLowerCase().includes(recherche.toLowerCase()) ||
        v.immatriculation.toLowerCase().includes(recherche.toLowerCase()) ||
        v.localisationActuelle.toLowerCase().includes(recherche.toLowerCase())

      const correspondStatut = filtreStatut === "tous" || v.statutVehicule === filtreStatut
      const correspondCarburant = filtreCarburant === "tous" || v.typeCarburant === filtreCarburant

      return correspondRecherche && correspondStatut && correspondCarburant
    })
  }, [recherche, filtreStatut, filtreCarburant, vehicules])

  const reinitialiserFiltres = () => {
    setFiltreStatut("tous")
    setFiltreCarburant("tous")
    setRecherche("")
  }

  const filtresActifs = filtreStatut !== "tous" || filtreCarburant !== "tous" || recherche !== ""

  const handleSauvegarderVehicule = (vehicule: Vehicule) => {
    if (vehiculeEdite) {
      // Modification
      setVehicules((prev) => prev.map((v) => (v.id === vehicule.id ? vehicule : v)))
    } else {
      // Création
      setVehicules((prev) => [...prev, vehicule])
    }
    setModalEdition(false)
    setVehiculeEdite(null)
  }

  const ouvrirEdition = (vehicule?: Vehicule) => {
    setVehiculeEdite(vehicule || null)
    setModalEdition(true)
  }

  return (
    <div className="space-y-6">
      {/* Actions bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Search */}
          <div className="relative flex-1 sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un véhicule..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              className="pl-10 bg-card border-border"
            />
            {recherche && (
              <button
                onClick={() => setRecherche("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter button */}
          <Button
            variant={filtresOuverts ? "default" : "outline"}
            size="icon"
            onClick={() => setFiltresOuverts(!filtresOuverts)}
            className="relative"
          >
            <Filter className="w-4 h-4" />
            {filtresActifs && <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-primary rounded-full" />}
          </Button>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* View toggle */}
          <div className="flex items-center bg-card border border-border rounded-lg p-1">
            <button
              onClick={() => setVueGrille(true)}
              className={`p-2 rounded-md transition-colors ${
                vueGrille ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setVueGrille(false)}
              className={`p-2 rounded-md transition-colors ${
                !vueGrille ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <Button className="gap-2" onClick={() => ouvrirEdition()}>
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Ajouter</span>
          </Button>
        </div>
      </div>

      {/* Filters panel */}
      <AnimatePresence>
        {filtresOuverts && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <FiltresVehicules
              filtreStatut={filtreStatut}
              setFiltreStatut={setFiltreStatut}
              filtreCarburant={filtreCarburant}
              setFiltreCarburant={setFiltreCarburant}
              onReinitialiser={reinitialiserFiltres}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {vehiculesFiltres.length} véhicule{vehiculesFiltres.length !== 1 ? "s" : ""} trouvé
          {vehiculesFiltres.length !== 1 ? "s" : ""}
        </p>
        {filtresActifs && (
          <Button variant="ghost" size="sm" onClick={reinitialiserFiltres} className="text-muted-foreground">
            <X className="w-3 h-3 mr-1" />
            Effacer les filtres
          </Button>
        )}
      </div>

      {/* Vehicles grid/list */}
      {vueGrille ? (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {vehiculesFiltres.map((vehicule) => (
              <motion.div
                key={vehicule.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <CarteVehicule vehicule={vehicule} onVoir={() => setVehiculeSelectionne(vehicule)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <TableauVehicules vehicules={vehiculesFiltres} onVoir={(v) => setVehiculeSelectionne(v)} />
      )}

      {/* Empty state */}
      {vehiculesFiltres.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-16 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Aucun véhicule trouvé</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Essayez de modifier vos critères de recherche ou de réinitialiser les filtres.
          </p>
          <Button variant="outline" className="mt-4 bg-transparent" onClick={reinitialiserFiltres}>
            Réinitialiser les filtres
          </Button>
        </motion.div>
      )}

      {/* Vehicle detail modal */}
      <ModalVehicule vehicule={vehiculeSelectionne} onFermer={() => setVehiculeSelectionne(null)} />

      <ModalEditionVehicule
        vehicule={vehiculeEdite}
        ouvert={modalEdition}
        onFermer={() => {
          setModalEdition(false)
          setVehiculeEdite(null)
        }}
        onSauvegarder={handleSauvegarderVehicule}
      />
    </div>
  )
}
