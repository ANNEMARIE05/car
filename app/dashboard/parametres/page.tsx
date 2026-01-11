import { Suspense } from "react"
import { ParametresContent } from "@/components/parametres/parametres-content"

export default function ParametresPage() {
  return (
    <Suspense fallback={<ParametresLoading />}>
      <ParametresContent />
    </Suspense>
  )
}

function ParametresLoading() {
  return (
    <div className="p-6 lg:p-8">
      <div className="h-8 w-48 bg-secondary animate-pulse rounded-lg mb-6" />
      <div className="space-y-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-48 bg-secondary animate-pulse rounded-lg" />
        ))}
      </div>
    </div>
  )
}
