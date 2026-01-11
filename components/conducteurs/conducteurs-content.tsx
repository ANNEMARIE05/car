"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Users, Search, Plus, Grid3X3, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { conducteurs, type Conducteur, type StatutConducteur, type TypeConducteur } from "@/data/conducteurs"
import { CarteConducteur } from "./carte-conducteur"
import { TableauConducteurs } from "./tableau-conducteurs"
import { ModalConducteur } from "./modal-conducteur"
import { ModalEditionConducteur } from "./modal-edition-conducteur"

export function ConducteursContent() {
  const [recherche, setRecherche] = useState("")
  const [filtreStatut, setFiltreStatut] = useState<StatutConducteur | "tous">("tous")
  const [filtreType, setFiltreType] = useState<TypeConducteur | "tous">("tous")
  const [modeAffichage, setModeAffichage] = useState<"grille" | "liste">("grille")
  const [conducteurSelectionne, setConducteurSelectionne] = useState<Conducteur | null>(null)
  const [modalEdition, setModalEdition] = useState(false)
  const [conducteurEdite, setConducteurEdite] = useState<Conducteur | null>(null)

  const conducteursFiltres = conducteurs.filter((c) => {
    const matchRecherche =
      `${c.prenom} ${c.nom}`.toLowerCase().includes(recherche.toLowerCase()) ||
      c.email.toLowerCase().includes(recherche.toLowerCase()) ||
      c.telephone.includes(recherche)
    const matchStatut = filtreStatut === "tous" || c.statut_conducteur === filtreStatut
    const matchType = filtreType === "tous" || c.type_conducteur === filtreType
    return matchRecherche && matchStatut && matchType
  })

  const statsParStatut = {
    actif: conducteurs.filter((c) => c.statut_conducteur === "actif").length,
    inactif: conducteurs.filter((c) => c.statut_conducteur === "inactif").length,
    suspendu: conducteurs.filter((c) => c.statut_conducteur === "suspendu").length,
  }

  const ouvrirEdition = (conducteur?: Conducteur) => {
    setConducteurEdite(conducteur || null)
    setModalEdition(true)
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Users className="w-6 h-6 text-primary" />
            Conducteurs
          </h1>
          <p className="text-muted-foreground text-sm mt-1">{conducteurs.length} conducteurs enregistrés</p>
        </div>
        <Button onClick={() => ouvrirEdition()} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Ajouter un conducteur
        </Button>
      </div>

      {/* Stats rapides */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 bg-success/5 border-success/20">
          <p className="text-2xl font-bold text-success">{statsParStatut.actif}</p>
          <p className="text-xs text-muted-foreground">Actifs</p>
        </Card>
        <Card className="p-4 bg-secondary border-border">
          <p className="text-2xl font-bold text-muted-foreground">{statsParStatut.inactif}</p>
          <p className="text-xs text-muted-foreground">Inactifs</p>
        </Card>
        <Card className="p-4 bg-destructive/5 border-destructive/20">
          <p className="text-2xl font-bold text-destructive">{statsParStatut.suspendu}</p>
          <p className="text-xs text-muted-foreground">Suspendus</p>
        </Card>
      </div>

      {/* Filtres */}
      <Card className="p-4 bg-card border-border">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher par nom, email ou téléphone..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-3">
            <select
              value={filtreStatut}
              onChange={(e) => setFiltreStatut(e.target.value as StatutConducteur | "tous")}
              className="h-10 px-3 rounded-md border border-input bg-background text-sm"
            >
              <option value="tous">Tous les statuts</option>
              <option value="actif">Actif</option>
              <option value="inactif">Inactif</option>
              <option value="suspendu">Suspendu</option>
            </select>

            <select
              value={filtreType}
              onChange={(e) => setFiltreType(e.target.value as TypeConducteur | "tous")}
              className="h-10 px-3 rounded-md border border-input bg-background text-sm"
            >
              <option value="tous">Tous les types</option>
              <option value="interne">Interne</option>
              <option value="externe">Externe</option>
              <option value="occasionnel">Occasionnel</option>
            </select>

            <div className="flex border border-input rounded-md overflow-hidden">
              <button
                onClick={() => setModeAffichage("grille")}
                className={`p-2.5 transition-colors ${modeAffichage === "grille" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-secondary"}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setModeAffichage("liste")}
                className={`p-2.5 transition-colors ${modeAffichage === "liste" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-secondary"}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Liste des conducteurs */}
      {conducteursFiltres.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
            <Users className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">Aucun conducteur trouvé</h3>
          <p className="text-muted-foreground text-sm mb-4">Modifiez vos filtres ou ajoutez un nouveau conducteur</p>
          <Button onClick={() => ouvrirEdition()}>
            <Plus className="w-4 h-4 mr-2" />
            Ajouter un conducteur
          </Button>
        </Card>
      ) : modeAffichage === "grille" ? (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {conducteursFiltres.map((conducteur, index) => (
            <CarteConducteur
              key={conducteur.id}
              conducteur={conducteur}
              index={index}
              onVoir={() => setConducteurSelectionne(conducteur)}
              onEditer={() => ouvrirEdition(conducteur)}
            />
          ))}
        </motion.div>
      ) : (
        <TableauConducteurs
          conducteurs={conducteursFiltres}
          onVoir={setConducteurSelectionne}
          onEditer={ouvrirEdition}
        />
      )}

      {/* Modals */}
      <ModalConducteur conducteur={conducteurSelectionne} onFermer={() => setConducteurSelectionne(null)} />
      <ModalEditionConducteur
        conducteur={conducteurEdite}
        ouvert={modalEdition}
        onFermer={() => setModalEdition(false)}
      />
    </div>
  )
}
