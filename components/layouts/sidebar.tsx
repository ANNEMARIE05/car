"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Car,
  LayoutDashboard,
  Settings,
  LogOut,
  ChevronLeft,
  Users,
  Wrench,
  FileText,
  HelpCircle,
  History,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useSidebar } from "@/contexts/sidebar-context"

const elementsNavigation = [
  { nom: "Tableau de bord", icone: LayoutDashboard, href: "/dashboard" },
  { nom: "Véhicules", icone: Car, href: "/dashboard/vehicules" },
  { nom: "Conducteurs", icone: Users, href: "/dashboard/conducteurs" },
  { nom: "Maintenance", icone: Wrench, href: "/dashboard/maintenance" },
  { nom: "Rapports", icone: FileText, href: "/dashboard/rapports" },
  { nom: "Historique", icone: History, href: "/dashboard/historique" },
]

const elementsSecondaires = [
  { nom: "Paramètres", icone: Settings, href: "/dashboard/parametres" },
  { nom: "Aide", icone: HelpCircle, href: "/dashboard/aide" },
]

export function Sidebar() {
  const pathname = usePathname()
  const { estReduit, toggleSidebar } = useSidebar()

  return (
    <motion.aside
      initial={false}
      animate={{ width: estReduit ? 80 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border flex flex-col z-50"
    >
      {/* En-tête */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sidebar-primary flex items-center justify-center shrink-0">
            <Car className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          <AnimatePresence mode="wait">
            {!estReduit && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="text-lg font-bold text-sidebar-foreground whitespace-nowrap"
              >
                AutoFleet Pro
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        <button
          onClick={toggleSidebar}
          className="w-8 h-8 rounded-lg bg-sidebar-accent hover:bg-sidebar-accent/80 flex items-center justify-center text-sidebar-foreground transition-colors"
        >
          <motion.div animate={{ rotate: estReduit ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronLeft className="w-4 h-4" />
          </motion.div>
        </button>
      </div>

      {/* Navigation principale */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <AnimatePresence mode="wait">
          {!estReduit && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs font-medium text-sidebar-foreground/50 uppercase tracking-wider px-3 mb-2"
            >
              Menu principal
            </motion.p>
          )}
        </AnimatePresence>

        {elementsNavigation.map((element) => {
          const estActif = pathname === element.href
          return (
            <Link
              key={element.href}
              href={element.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                estActif
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
              )}
            >
              <element.icone className={cn("w-5 h-5 shrink-0", estActif && "text-sidebar-primary-foreground")} />
              <AnimatePresence mode="wait">
                {!estReduit && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="font-medium whitespace-nowrap"
                  >
                    {element.nom}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Tooltip when collapsed */}
              {estReduit && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg z-50">
                  {element.nom}
                </div>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Navigation secondaire */}
      <div className="p-3 border-t border-sidebar-border space-y-1">
        <AnimatePresence mode="wait">
          {!estReduit && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs font-medium text-sidebar-foreground/50 uppercase tracking-wider px-3 mb-2"
            >
              Paramètres
            </motion.p>
          )}
        </AnimatePresence>

        {elementsSecondaires.map((element) => {
          const estActif = pathname === element.href
          return (
            <Link
              key={element.href}
              href={element.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                estActif
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
              )}
            >
              <element.icone className="w-5 h-5 shrink-0" />
              <AnimatePresence mode="wait">
                {!estReduit && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="font-medium whitespace-nowrap"
                  >
                    {element.nom}
                  </motion.span>
                )}
              </AnimatePresence>

              {estReduit && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg z-50">
                  {element.nom}
                </div>
              )}
            </Link>
          )
        })}
      </div>

      {/* Profil utilisateur */}
      <div className="p-3 border-t border-sidebar-border">
        <div
          className={cn("flex items-center gap-3 p-2 rounded-lg bg-sidebar-accent/50", estReduit && "justify-center")}
        >
          <div className="w-9 h-9 rounded-full bg-sidebar-primary flex items-center justify-center shrink-0">
            <span className="text-sm font-semibold text-sidebar-primary-foreground">AD</span>
          </div>
          <AnimatePresence mode="wait">
            {!estReduit && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex-1 min-w-0"
              >
                <p className="text-sm font-medium text-sidebar-foreground truncate">Admin Demo</p>
                <p className="text-xs text-sidebar-foreground/60 truncate">admin@autofleet.fr</p>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence mode="wait">
            {!estReduit && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-1.5 rounded-md hover:bg-sidebar-accent text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  )
}
