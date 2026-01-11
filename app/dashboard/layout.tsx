"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { Sidebar } from "@/components/layouts/sidebar"
import { Header } from "@/components/layouts/header"
import { SidebarProvider, useSidebar } from "@/contexts/sidebar-context"

function DashboardLayoutInner({ children }: { children: React.ReactNode }) {
  const [menuMobileOuvert, setMenuMobileOuvert] = useState(false)
  const { estReduit } = useSidebar()

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar Desktop */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Sidebar Mobile */}
      <AnimatePresence>
        {menuMobileOuvert && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMenuMobileOuvert(false)}
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 h-screen w-[280px] z-50 lg:hidden"
            >
              <Sidebar />
              <button
                onClick={() => setMenuMobileOuvert(false)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-sidebar-accent text-sidebar-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main content - Dynamic padding based on sidebar state */}
      <motion.main
        className="min-h-screen transition-all duration-300"
        animate={{
          paddingLeft: estReduit ? 80 : 280,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{ paddingLeft: 280 }}
      >
        <Header onMenuToggle={() => setMenuMobileOuvert(true)} />
        <div className="p-6">{children}</div>
      </motion.main>
    </div>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <DashboardLayoutInner>{children}</DashboardLayoutInner>
    </SidebarProvider>
  )
}
