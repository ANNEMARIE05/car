import { Suspense } from "react"
import { ConducteursContent } from "@/components/conducteurs/conducteurs-content"

export default function ConducteursPage() {
  return (
    <Suspense fallback={<ConducteursLoading />}>
      <ConducteursContent />
    </Suspense>
  )
}

function ConducteursLoading() {
  return (
    <div className="p-6 lg:p-8">
      <div className="h-8 w-48 bg-secondary animate-pulse rounded-lg mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-48 bg-secondary animate-pulse rounded-lg" />
        ))}
      </div>
    </div>
  )
}
