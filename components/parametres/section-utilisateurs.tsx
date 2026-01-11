"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Pencil, Trash2, Shield, Check } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

interface Role {
  id: string
  nom: string
  description: string
  permissions: string[]
}

interface Utilisateur {
  id: string
  nom: string
  email: string
  role: string
  actif: boolean
}

const permissionsDisponibles = [
  { id: "vehicules_lecture", label: "Voir les véhicules" },
  { id: "vehicules_edition", label: "Modifier les véhicules" },
  { id: "conducteurs_lecture", label: "Voir les conducteurs" },
  { id: "conducteurs_edition", label: "Modifier les conducteurs" },
  { id: "rapports_lecture", label: "Voir les rapports" },
  { id: "rapports_export", label: "Exporter les rapports" },
  { id: "parametres_edition", label: "Modifier les paramètres" },
  { id: "utilisateurs_gestion", label: "Gérer les utilisateurs" },
]

export function SectionUtilisateurs() {
  const [roles, setRoles] = useState<Role[]>([
    {
      id: "r1",
      nom: "Administrateur",
      description: "Accès complet à toutes les fonctionnalités",
      permissions: permissionsDisponibles.map((p) => p.id),
    },
    {
      id: "r2",
      nom: "Gestionnaire",
      description: "Gestion des véhicules et conducteurs",
      permissions: [
        "vehicules_lecture",
        "vehicules_edition",
        "conducteurs_lecture",
        "conducteurs_edition",
        "rapports_lecture",
      ],
    },
    {
      id: "r3",
      nom: "Lecteur",
      description: "Consultation uniquement",
      permissions: ["vehicules_lecture", "conducteurs_lecture", "rapports_lecture"],
    },
  ])

  const [utilisateurs, setUtilisateurs] = useState<Utilisateur[]>([
    { id: "u1", nom: "Admin Demo", email: "admin@autofleet.fr", role: "Administrateur", actif: true },
    { id: "u2", nom: "Marie Gestionnaire", email: "marie@autofleet.fr", role: "Gestionnaire", actif: true },
    { id: "u3", nom: "Pierre Comptable", email: "pierre@autofleet.fr", role: "Lecteur", actif: true },
  ])

  const [roleEnEdition, setRoleEnEdition] = useState<Role | null>(null)
  const [modalUtilisateur, setModalUtilisateur] = useState(false)

  const togglePermission = (permId: string) => {
    if (!roleEnEdition) return
    const permissions = roleEnEdition.permissions.includes(permId)
      ? roleEnEdition.permissions.filter((p) => p !== permId)
      : [...roleEnEdition.permissions, permId]
    setRoleEnEdition({ ...roleEnEdition, permissions })
  }

  const sauvegarderRole = () => {
    if (!roleEnEdition) return
    setRoles(roles.map((r) => (r.id === roleEnEdition.id ? roleEnEdition : r)))
    setRoleEnEdition(null)
  }

  const toggleStatutUtilisateur = (userId: string) => {
    setUtilisateurs(utilisateurs.map((u) => (u.id === userId ? { ...u, actif: !u.actif } : u)))
  }

  return (
    <div className="space-y-6">
      {/* Rôles */}
      <Card className="p-6 border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Rôles</h2>
            <p className="text-sm text-muted-foreground">Définissez les rôles et leurs permissions</p>
          </div>
          <Button variant="outline" size="sm" className="bg-transparent">
            <Plus className="w-4 h-4 mr-1.5" />
            Nouveau rôle
          </Button>
        </div>

        <div className="space-y-3">
          {roles.map((role) => (
            <motion.div key={role.id} layout className="p-4 rounded-lg bg-secondary/30 border border-border">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{role.nom}</h3>
                    <p className="text-sm text-muted-foreground">{role.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {role.permissions.slice(0, 3).map((permId) => {
                        const perm = permissionsDisponibles.find((p) => p.id === permId)
                        return (
                          <span key={permId} className="px-2 py-0.5 rounded text-xs bg-primary/10 text-primary">
                            {perm?.label}
                          </span>
                        )
                      })}
                      {role.permissions.length > 3 && (
                        <span className="px-2 py-0.5 rounded text-xs bg-secondary text-muted-foreground">
                          +{role.permissions.length - 3} autres
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setRoleEnEdition(role)}>
                  <Pencil className="w-4 h-4" />
                </Button>
              </div>

              {/* Édition des permissions */}
              {roleEnEdition?.id === role.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="mt-4 pt-4 border-t border-border"
                >
                  <Label className="text-xs text-muted-foreground uppercase tracking-wider mb-3 block">
                    Permissions
                  </Label>
                  <div className="grid grid-cols-2 gap-2">
                    {permissionsDisponibles.map((perm) => {
                      const estActive = roleEnEdition.permissions.includes(perm.id)
                      return (
                        <button
                          key={perm.id}
                          type="button"
                          onClick={() => togglePermission(perm.id)}
                          className={`flex items-center gap-2 p-2 rounded-lg text-left text-sm transition-colors ${
                            estActive
                              ? "bg-primary/10 text-primary"
                              : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded border flex items-center justify-center ${
                              estActive ? "bg-primary border-primary" : "border-border"
                            }`}
                          >
                            {estActive && <Check className="w-3 h-3 text-primary-foreground" />}
                          </div>
                          {perm.label}
                        </button>
                      )
                    })}
                  </div>
                  <div className="flex justify-end gap-2 mt-4">
                    <Button type="button" variant="ghost" size="sm" onClick={() => setRoleEnEdition(null)}>
                      Annuler
                    </Button>
                    <Button type="button" size="sm" onClick={sauvegarderRole}>
                      Enregistrer
                    </Button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Utilisateurs */}
      <Card className="p-6 border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Utilisateurs</h2>
            <p className="text-sm text-muted-foreground">Gérez les comptes utilisateurs de votre agence</p>
          </div>
          <Button onClick={() => setModalUtilisateur(true)}>
            <Plus className="w-4 h-4 mr-1.5" />
            Inviter un utilisateur
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Utilisateur
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Rôle
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Statut
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {utilisateurs.map((user) => (
                <tr key={user.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">
                          {user.nom
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{user.nom}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleStatutUtilisateur(user.id)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        user.actif ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {user.actif ? "Actif" : "Inactif"}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm">
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
