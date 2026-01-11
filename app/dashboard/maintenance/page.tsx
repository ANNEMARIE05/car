import { Suspense } from "react"
import { MaintenanceContent } from "@/components/maintenance/maintenance-content"

export default function MaintenancePage() {
  return (
    <Suspense fallback={<div className="p-6 text-muted-foreground">Chargement...</div>}>
      <MaintenanceContent />
    </Suspense>
  )
}
