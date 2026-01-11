"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface SidebarContextType {
  estReduit: boolean
  setEstReduit: (value: boolean) => void
  toggleSidebar: () => void
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined)

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [estReduit, setEstReduit] = useState(false)

  const toggleSidebar = () => setEstReduit(!estReduit)

  return (
    <SidebarContext.Provider value={{ estReduit, setEstReduit, toggleSidebar }}>{children}</SidebarContext.Provider>
  )
}

export function useSidebar() {
  const context = useContext(SidebarContext)
  if (context === undefined) {
    throw new Error("useSidebar must be used within a SidebarProvider")
  }
  return context
}
