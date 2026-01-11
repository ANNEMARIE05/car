"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Bell, Search, Menu, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface Notification {
  id: string
  titre: string
  message: string
  type: "alerte" | "info" | "succes"
  lu: boolean
  date: string
}

const notificationsMock: Notification[] = [
  {
    id: "1",
    titre: "Assurance proche échéance",
    message: "Le véhicule EF-456-GH a une assurance expirant dans 9 jours",
    type: "alerte",
    lu: false,
    date: "Il y a 2 heures",
  },
  {
    id: "2",
    titre: "Contrôle technique expiré",
    message: "Le véhicule CD-234-EF nécessite un contrôle technique",
    type: "alerte",
    lu: false,
    date: "Il y a 5 heures",
  },
  {
    id: "3",
    titre: "Entretien programmé",
    message: "Le véhicule IJ-789-KL a un entretien prévu le 01/02/2026",
    type: "info",
    lu: true,
    date: "Hier",
  },
]

const titresPages: Record<string, string> = {
  "/dashboard": "Tableau de bord",
  "/dashboard/vehicules": "Gestion des véhicules",
  "/dashboard/conducteurs": "Gestion des conducteurs",
  "/dashboard/maintenance": "Maintenance",
  "/dashboard/rapports": "Rapports & Analyses",
  "/dashboard/historique": "Historique",
  "/dashboard/parametres": "Paramètres",
  "/dashboard/aide": "Aide",
}

interface HeaderProps {
  onMenuToggle?: () => void
}

export function Header({ onMenuToggle }: HeaderProps) {
  const pathname = usePathname()
  const [rechercheOuverte, setRechercheOuverte] = useState(false)
  const [notificationsOuvertes, setNotificationsOuvertes] = useState(false)
  const [termeRecherche, setTermeRecherche] = useState("")

  const notificationsNonLues = notificationsMock.filter((n) => !n.lu).length
  const titre = titresPages[pathname] || "Tableau de bord"

  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button onClick={onMenuToggle} className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors">
          <Menu className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-xl font-semibold text-foreground">{titre}</h1>
          <p className="text-sm text-muted-foreground hidden sm:block">Bienvenue dans votre espace de gestion</p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <AnimatePresence mode="wait">
          {rechercheOuverte ? (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative hidden sm:block"
            >
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher un véhicule..."
                value={termeRecherche}
                onChange={(e) => setTermeRecherche(e.target.value)}
                className="pl-9 pr-9 h-10 bg-secondary/50"
                autoFocus
              />
              <button
                onClick={() => {
                  setRechercheOuverte(false)
                  setTermeRecherche("")
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ) : (
            <Button variant="ghost" size="icon" onClick={() => setRechercheOuverte(true)} className="hidden sm:flex">
              <Search className="w-5 h-5" />
            </Button>
          )}
        </AnimatePresence>

        {/* Notifications */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setNotificationsOuvertes(!notificationsOuvertes)}
            className="relative"
          >
            <Bell className="w-5 h-5" />
            {notificationsNonLues > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-destructive text-destructive-foreground text-xs font-medium rounded-full flex items-center justify-center">
                {notificationsNonLues}
              </span>
            )}
          </Button>

          <AnimatePresence>
            {notificationsOuvertes && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-40"
                  onClick={() => setNotificationsOuvertes(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-4 border-b border-border flex items-center justify-between">
                    <h3 className="font-semibold text-foreground">Notifications</h3>
                    <span className="text-xs text-muted-foreground">{notificationsNonLues} non lues</span>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notificationsMock.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 border-b border-border last:border-0 hover:bg-secondary/50 transition-colors cursor-pointer ${
                          !notification.lu ? "bg-primary/5" : ""
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                              notification.type === "alerte"
                                ? "bg-destructive"
                                : notification.type === "succes"
                                  ? "bg-success"
                                  : "bg-primary"
                            }`}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground">{notification.titre}</p>
                            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{notification.message}</p>
                            <p className="text-xs text-muted-foreground/70 mt-1">{notification.date}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-border">
                    <Button variant="ghost" className="w-full text-sm" size="sm">
                      Voir toutes les notifications
                    </Button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* User avatar (mobile) */}
        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center lg:hidden">
          <span className="text-sm font-semibold text-primary-foreground">AD</span>
        </div>
      </div>
    </header>
  )
}
