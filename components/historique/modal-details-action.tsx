"use client"

import type React from "react"

import { motion, AnimatePresence } from "framer-motion"
import { X, Plus, Pencil, Trash2, LogIn, Download, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { ActionHistorique, TypeAction } from "@/data/historique"

interface ModalDetailsActionProps {
  action: ActionHistorique | null
  onFermer: () => void
}

const typeActionConfig: Record<TypeAction, { label: string; icon: React.ElementType; couleur: string }> = {
  creation: { label: "Création", icon: Plus, couleur: "text-success bg-success/10 border-success/20" },
  modification: { label: "Modification", icon: Pencil, couleur: "text-primary bg-primary/10 border-primary/20" },
  suppression: {
    label: "Suppression",
    icon: Trash2,
    couleur: "text-destructive bg-destructive/10 border-destructive/20",
  },
  connexion: { label: "Connexion", icon: LogIn, couleur: "text-muted-foreground bg-secondary border-border" },
  export: { label: "Export", icon: Download, couleur: "text-warning-foreground bg-warning/10 border-warning/20" },
}

export function ModalDetailsAction({ action, onFermer }: ModalDetailsActionProps) {
  if (!action) return null

  const config = typeActionConfig[action.type_action]
  const IconType = config.icon

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const renderValue = (value: unknown): string => {
    if (typeof value === "object" && value !== null) {
      return JSON.stringify(value, null, 2)
    }
    return String(value)
  }

  return (
    <AnimatePresence>
      {action && (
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
            className="fixed inset-4 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-lg bg-card rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-start justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${config.couleur}`}>
                  <IconType className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">{config.label}</h2>
                  <p className="text-sm text-muted-foreground">{formatDate(action.date_action)}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={onFermer}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <Card className="p-4 bg-secondary/30 border-border">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Référence</p>
                    <p className="text-sm font-medium text-foreground">{action.reference}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Utilisateur</p>
                    <p className="text-sm font-medium text-foreground">{action.utilisateur}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Adresse IP</p>
                    <p className="text-sm font-mono text-foreground">{action.ip_action}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Entité</p>
                    <p className="text-sm font-medium text-foreground capitalize">{action.entite}</p>
                  </div>
                </div>
              </Card>

              {action.details?.description && (
                <Card className="p-4 bg-secondary/30 border-border">
                  <p className="text-xs text-muted-foreground mb-2">Description</p>
                  <p className="text-sm text-foreground">{action.details.description}</p>
                </Card>
              )}

              {/* Avant / Après */}
              {(action.details?.avant || action.details?.apres) && (
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Modifications apportées
                  </p>

                  <div className="grid grid-cols-1 gap-3">
                    {action.details?.avant && (
                      <Card className="p-4 bg-destructive/5 border-destructive/20">
                        <p className="text-xs font-medium text-destructive mb-2">Avant</p>
                        <div className="space-y-2">
                          {Object.entries(action.details.avant).map(([key, value]) => (
                            <div key={key} className="flex justify-between text-sm">
                              <span className="text-muted-foreground">{key}</span>
                              <span className="text-foreground font-mono">{renderValue(value)}</span>
                            </div>
                          ))}
                        </div>
                      </Card>
                    )}

                    {action.details?.avant && action.details?.apres && (
                      <div className="flex justify-center">
                        <ArrowRight className="w-5 h-5 text-muted-foreground rotate-90" />
                      </div>
                    )}

                    {action.details?.apres && (
                      <Card className="p-4 bg-success/5 border-success/20">
                        <p className="text-xs font-medium text-success mb-2">Après</p>
                        <div className="space-y-2">
                          {Object.entries(action.details.apres).map(([key, value]) => (
                            <div key={key} className="flex justify-between text-sm">
                              <span className="text-muted-foreground">{key}</span>
                              <span className="text-foreground font-mono">{renderValue(value)}</span>
                            </div>
                          ))}
                        </div>
                      </Card>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-border shrink-0">
              <Button variant="outline" onClick={onFermer} className="w-full bg-transparent">
                Fermer
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
