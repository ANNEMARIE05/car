"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  History,
  Search,
  Filter,
  Calendar,
  ChevronDown,
  Eye,
  Plus,
  Pencil,
  Trash2,
  LogIn,
  Download,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import {
  actionsHistorique,
  utilisateurs,
  type ActionHistorique,
  type TypeAction,
  type EntiteAction,
} from "@/data/historique"
import { ModalDetailsAction } from "./modal-details-action"

const typeActionConfig: Record<TypeAction, { label: string; icon: React.ElementType; couleur: string }> = {
  creation: { label: "Création", icon: Plus, couleur: "text-success bg-success/10" },
  modification: { label: "Modification", icon: Pencil, couleur: "text-primary bg-primary/10" },
  suppression: { label: "Suppression", icon: Trash2, couleur: "text-destructive bg-destructive/10" },
  connexion: { label: "Connexion", icon: LogIn, couleur: "text-muted-foreground bg-secondary" },
  export: { label: "Export", icon: Download, couleur: "text-warning-foreground bg-warning/10" },
}

const entiteLabels: Record<EntiteAction, string> = {
  vehicule: "Véhicule",
  conducteur: "Conducteur",
  utilisateur: "Utilisateur",
  parametre: "Paramètre",
  rapport: "Rapport",
}

export function HistoriqueContent() {
  const [recherche, setRecherche] = useState("")
  const [filtreType, setFiltreType] = useState<TypeAction | "tous">("tous")
  const [filtreEntite, setFiltreEntite] = useState<EntiteAction | "tous">("tous")
  const [filtreUtilisateur, setFiltreUtilisateur] = useState<string>("tous")
  const [dateDebut, setDateDebut] = useState("")
  const [dateFin, setDateFin] = useState("")
  const [filtresOuverts, setFiltresOuverts] = useState(false)
  const [actionSelectionnee, setActionSelectionnee] = useState<ActionHistorique | null>(null)
  const [page, setPage] = useState(1)
  const parPage = 8

  const actionsFiltrees = actionsHistorique.filter((action) => {
    const matchRecherche =
      action.reference.toLowerCase().includes(recherche.toLowerCase()) ||
      action.utilisateur.toLowerCase().includes(recherche.toLowerCase())
    const matchType = filtreType === "tous" || action.type_action === filtreType
    const matchEntite = filtreEntite === "tous" || action.entite === filtreEntite
    const matchUtilisateur = filtreUtilisateur === "tous" || action.utilisateur === filtreUtilisateur

    const dateAction = new Date(action.date_action)
    const matchDateDebut = !dateDebut || dateAction >= new Date(dateDebut)
    const matchDateFin = !dateFin || dateAction <= new Date(dateFin + "T23:59:59")

    return matchRecherche && matchType && matchEntite && matchUtilisateur && matchDateDebut && matchDateFin
  })

  const totalPages = Math.ceil(actionsFiltrees.length / parPage)
  const actionsPaginees = actionsFiltrees.slice((page - 1) * parPage, page * parPage)

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  const formatHeure = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const reinitialiserFiltres = () => {
    setFiltreType("tous")
    setFiltreEntite("tous")
    setFiltreUtilisateur("tous")
    setDateDebut("")
    setDateFin("")
    setRecherche("")
    setPage(1)
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <History className="w-6 h-6 text-primary" />
            Historique
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Journal des actions système ({actionsFiltrees.length} entrées)
          </p>
        </div>
      </div>

      {/* Barre de recherche et filtres */}
      <Card className="p-4 bg-card border-border">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher par référence ou utilisateur..."
              value={recherche}
              onChange={(e) => {
                setRecherche(e.target.value)
                setPage(1)
              }}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setFiltresOuverts(!filtresOuverts)}
            className="flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            Filtres avancés
            <ChevronDown className={`w-4 h-4 transition-transform ${filtresOuverts ? "rotate-180" : ""}`} />
          </Button>
        </div>

        <AnimatePresence>
          {filtresOuverts && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-4 border-t border-border mt-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Type d&apos;action</label>
                  <select
                    value={filtreType}
                    onChange={(e) => {
                      setFiltreType(e.target.value as TypeAction | "tous")
                      setPage(1)
                    }}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  >
                    <option value="tous">Tous les types</option>
                    <option value="creation">Création</option>
                    <option value="modification">Modification</option>
                    <option value="suppression">Suppression</option>
                    <option value="connexion">Connexion</option>
                    <option value="export">Export</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Entité</label>
                  <select
                    value={filtreEntite}
                    onChange={(e) => {
                      setFiltreEntite(e.target.value as EntiteAction | "tous")
                      setPage(1)
                    }}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  >
                    <option value="tous">Toutes les entités</option>
                    <option value="vehicule">Véhicule</option>
                    <option value="conducteur">Conducteur</option>
                    <option value="utilisateur">Utilisateur</option>
                    <option value="parametre">Paramètre</option>
                    <option value="rapport">Rapport</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Utilisateur</label>
                  <select
                    value={filtreUtilisateur}
                    onChange={(e) => {
                      setFiltreUtilisateur(e.target.value)
                      setPage(1)
                    }}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  >
                    <option value="tous">Tous les utilisateurs</option>
                    {utilisateurs.map((user) => (
                      <option key={user} value={user}>
                        {user}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Date début
                  </label>
                  <Input
                    type="date"
                    value={dateDebut}
                    onChange={(e) => {
                      setDateDebut(e.target.value)
                      setPage(1)
                    }}
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Date fin
                  </label>
                  <Input
                    type="date"
                    value={dateFin}
                    onChange={(e) => {
                      setDateFin(e.target.value)
                      setPage(1)
                    }}
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button variant="ghost" size="sm" onClick={reinitialiserFiltres}>
                  Réinitialiser les filtres
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* Tableau des actions */}
      {actionsPaginees.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
            <History className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">Aucune action trouvée</h3>
          <p className="text-muted-foreground text-sm">Modifiez vos filtres pour voir d&apos;autres résultats</p>
        </Card>
      ) : (
        <Card className="overflow-hidden border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-secondary/50 border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Date
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Type
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Entité
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Référence
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Utilisateur
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    IP
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {actionsPaginees.map((action, index) => {
                  const config = typeActionConfig[action.type_action]
                  const IconType = config.icon
                  return (
                    <motion.tr
                      key={action.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="hover:bg-secondary/30 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="text-sm font-medium text-foreground">{formatDate(action.date_action)}</div>
                        <div className="text-xs text-muted-foreground">{formatHeure(action.date_action)}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.couleur}`}
                        >
                          <IconType className="w-3.5 h-3.5" />
                          {config.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-foreground">{entiteLabels[action.entite]}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm font-medium text-foreground">{action.reference}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-xs font-semibold text-primary">
                              {action.utilisateur
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </span>
                          </div>
                          <span className="text-sm text-foreground">{action.utilisateur}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs font-mono text-muted-foreground">{action.ip_action}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button variant="ghost" size="sm" onClick={() => setActionSelectionnee(action)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                      </td>
                    </motion.tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-secondary/30">
              <p className="text-sm text-muted-foreground">
                Page {page} sur {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  const pageNum = i + 1
                  return (
                    <Button
                      key={pageNum}
                      variant={page === pageNum ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPage(pageNum)}
                      className="w-8"
                    >
                      {pageNum}
                    </Button>
                  )
                })}
                <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </Card>
      )}

      {/* Modal détails */}
      <ModalDetailsAction action={actionSelectionnee} onFermer={() => setActionSelectionnee(null)} />
    </div>
  )
}
