import { Suspense } from "react"
import { HistoriqueContent } from "@/components/historique/historique-content"

export default function HistoriquePage() {
  return (
    <Suspense fallback={<HistoriqueLoading />}>
      <HistoriqueContent />
    </Suspense>
  )
}

function HistoriqueLoading() {
  return (
    <div className="p-6 lg:p-8">
      <div className="h-8 w-48 bg-secondary animate-pulse rounded-lg mb-6" />
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-secondary animate-pulse rounded-lg" />
        ))}
      </div>
    </div>
  )
}
