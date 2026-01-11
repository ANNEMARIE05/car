"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Wrench,
  Search,
  Plus,
  Filter,
  Calendar,
  AlertTriangle,
  Clock,
  Euro,
  Car,
  ChevronDown,
  Eye,
  Pencil,
  TrendingUp,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import {
  maintenances,
  alertesMaintenance,
  type Maintenance,
  type StatutMaintenance,
  type TypeEntretien,
  typeEntretienConfig,
  statutMaintenanceConfig,
  donneesRepartitionType,
  donneesEvolutionCouts,
  donneesVehiculesCouteux,
} from "@/data/maintenance"
import { GraphiqueRepartitionType } from "./graphique-repartition-type"
import { GraphiqueEvolutionCouts } from "./graphique-evolution-couts"
import { GraphiqueVehiculesCouteux } from "./graphique-vehicules-couteux"
import { ModalMaintenance } from "./modal-maintenance"
import { ModalEditionMaintenance } from "./modal-edition-maintenance"

export function MaintenanceContent() {
  const [recherche, setRecherche] = useState("")
  const [filtreStatut, setFiltreStatut] = useState<StatutMaintenance | "tous">("tous")
  const [filtreType, setFiltreType] = useState<TypeEntretien | "tous">("tous")
  const [filtresOuverts, setFiltresOuverts] = useState(false)
  const [maintenanceSelectionnee, setMaintenanceSelectionnee] = useState<Maintenance | null>(null)
  const [modalEdition, setModalEdition] = useState(false)
  const [maintenanceEditee, setMaintenanceEditee] = useState<Maintenance | null>(null)

  const maintenancesFiltrees = useMemo(() => {
    return maintenances.filter((m) => {
      const matchRecherche =
        m.reference_maintenance.toLowerCase().includes(recherche.toLowerCase()) ||
        m.immatriculation.toLowerCase().includes(recherche.toLowerCase()) ||
        m.marque_modele.toLowerCase().includes(recherche.toLowerCase())
      const matchStatut = filtreStatut === "tous" || m.statut_maintenance === filtreStatut
      const matchType = filtreType === "tous" || m.type_entretien === filtreType
      return matchRecherche && matchStatut && matchType
    })
  }, [recherche, filtreStatut, filtreType])

  // KPIs
  const maintenancesPrevues = maintenances.filter((m) => m.statut_maintenance === "planifiee").length
  const maintenancesEnRetard = maintenances.filter((m) => m.statut_maintenance === "en_retard").length
  const maintenancesEnCours = maintenances.filter((m) => m.statut_maintenance === "en_cours").length
  const coutTotalMaintenance = maintenances.reduce((acc, m) => acc + (m.cout_reel || m.cout_estime), 0)
  const coutMoyenParVehicule = Math.round(coutTotalMaintenance / 8)

  const alertesHautes = alertesMaintenance.filter((a) => a.priorite === "haute")

  const ouvrirEdition = (maintenance?: Maintenance) => {
    setMaintenanceEditee(maintenance || null)
    setModalEdition(true)
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Wrench className="w-6 h-6 text-primary" />
            Maintenance
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Planification et suivi des entretiens</p>
        </div>
        <Button onClick={() => ouvrirEdition()} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Planifier un entretien
        </Button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
          <Card className="p-4 bg-blue-500/5 border-blue-500/20">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-foreground">{maintenancesPrevues}</p>
            <p className="text-xs text-muted-foreground mt-1">Planifiées</p>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card className="p-4 bg-destructive/5 border-destructive/20">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
            </div>
            <p className="text-2xl font-bold text-foreground">{maintenancesEnRetard}</p>
            <p className="text-xs text-muted-foreground mt-1">En retard</p>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="p-4 bg-yellow-500/5 border-yellow-500/20">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <p className="text-2xl font-bold text-foreground">{maintenancesEnCours}</p>
            <p className="text-xs text-muted-foreground mt-1">En cours</p>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <Euro className="w-5 h-5 text-primary" />
            </div>
            <p className="text-2xl font-bold text-foreground">{coutTotalMaintenance.toLocaleString("fr-FR")}€</p>
            <p className="text-xs text-muted-foreground mt-1">Coût total</p>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="p-4 bg-secondary border-border">
            <div className="flex items-center justify-between mb-2">
              <Car className="w-5 h-5 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold text-foreground">{coutMoyenParVehicule.toLocaleString("fr-FR")}€</p>
            <p className="text-xs text-muted-foreground mt-1">Coût moyen/véhicule</p>
          </Card>
        </motion.div>
      </div>

      {/* Alertes */}
      {alertesHautes.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <Card className="p-4 bg-destructive/5 border-destructive/20">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              <h3 className="font-semibold text-foreground">Alertes prioritaires</h3>
            </div>
            <div className="space-y-2">
              {alertesHautes.map((alerte) => (
                <div
                  key={alerte.id}
                  className="flex items-center justify-between p-3 bg-background rounded-lg border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
                      <Car className="w-4 h-4 text-destructive" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{alerte.immatriculation}</p>
                      <p className="text-xs text-muted-foreground">{alerte.message}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    Voir
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="p-6 border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Répartition par type</h3>
                <p className="text-xs text-muted-foreground">Types d&apos;entretien</p>
              </div>
              <Wrench className="w-5 h-5 text-primary" />
            </div>
            <GraphiqueRepartitionType donnees={donneesRepartitionType} />
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <Card className="p-6 border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Évolution des coûts</h3>
                <p className="text-xs text-muted-foreground">6 derniers mois</p>
              </div>
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <GraphiqueEvolutionCouts donnees={donneesEvolutionCouts} />
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="p-6 border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Véhicules les plus coûteux</h3>
                <p className="text-xs text-muted-foreground">Top 5</p>
              </div>
              <Euro className="w-5 h-5 text-primary" />
            </div>
            <GraphiqueVehiculesCouteux donnees={donneesVehiculesCouteux} />
          </Card>
        </motion.div>
      </div>

      {/* Filtres et tableau */}
      <Card className="p-4 bg-card border-border">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher par référence, immatriculation..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setFiltresOuverts(!filtresOuverts)}
            className="flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            Filtres
            <ChevronDown className={`w-4 h-4 transition-transform ${filtresOuverts ? "rotate-180" : ""}`} />
          </Button>
        </div>

        <AnimatePresence>
          {filtresOuverts && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border mt-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Statut</label>
                  <select
                    value={filtreStatut}
                    onChange={(e) => setFiltreStatut(e.target.value as StatutMaintenance | "tous")}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  >
                    <option value="tous">Tous les statuts</option>
                    <option value="planifiee">Planifiée</option>
                    <option value="en_cours">En cours</option>
                    <option value="terminee">Terminée</option>
                    <option value="en_retard">En retard</option>
                    <option value="annulee">Annulée</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                    Type d&apos;entretien
                  </label>
                  <select
                    value={filtreType}
                    onChange={(e) => setFiltreType(e.target.value as TypeEntretien | "tous")}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  >
                    <option value="tous">Tous les types</option>
                    <option value="vidange">Vidange</option>
                    <option value="revision">Révision</option>
                    <option value="freins">Freins</option>
                    <option value="pneus">Pneus</option>
                    <option value="climatisation">Climatisation</option>
                    <option value="distribution">Distribution</option>
                    <option value="carrosserie">Carrosserie</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* Tableau des maintenances */}
      {maintenancesFiltrees.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
            <Wrench className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">Aucune maintenance trouvée</h3>
          <p className="text-muted-foreground text-sm mb-4">Modifiez vos filtres ou planifiez un nouvel entretien</p>
          <Button onClick={() => ouvrirEdition()}>
            <Plus className="w-4 h-4 mr-2" />
            Planifier un entretien
          </Button>
        </Card>
      ) : (
        <Card className="overflow-hidden border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-secondary/50 border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Référence
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Véhicule
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Type
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Date prévue
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Coût
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Garage
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {maintenancesFiltrees.map((maintenance, index) => {
                  const typeConfig = typeEntretienConfig[maintenance.type_entretien]
                  const statutConfig = statutMaintenanceConfig[maintenance.statut_maintenance]
                  return (
                    <motion.tr
                      key={maintenance.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className="hover:bg-secondary/30 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <span className="text-sm font-medium text-foreground">{maintenance.reference_maintenance}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-sm font-medium text-foreground">{maintenance.immatriculation}</p>
                          <p className="text-xs text-muted-foreground">{maintenance.marque_modele}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${typeConfig.couleur}`}>
                          {typeConfig.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statutConfig.couleur}`}>
                          {statutConfig.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-foreground">{formatDate(maintenance.date_prevue)}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {(maintenance.cout_reel || maintenance.cout_estime).toLocaleString("fr-FR")}€
                          </p>
                          {maintenance.cout_reel && maintenance.cout_reel !== maintenance.cout_estime && (
                            <p className="text-xs text-muted-foreground">
                              Est: {maintenance.cout_estime.toLocaleString("fr-FR")}€
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-foreground">{maintenance.garage}</span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="ghost" size="sm" onClick={() => setMaintenanceSelectionnee(maintenance)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => ouvrirEdition(maintenance)}>
                            <Pencil className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Modals */}
      <ModalMaintenance maintenance={maintenanceSelectionnee} onFermer={() => setMaintenanceSelectionnee(null)} />
      <ModalEditionMaintenance
        maintenance={maintenanceEditee}
        ouvert={modalEdition}
        onFermer={() => {
          setModalEdition(false)
          setMaintenanceEditee(null)
        }}
      />
    </div>
  )
}
