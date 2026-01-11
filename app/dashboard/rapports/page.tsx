import { Suspense } from "react"
import { RapportsContent } from "@/components/rapports/rapports-content"

export default function RapportsPage() {
  return (
    <Suspense fallback={<RapportsLoading />}>
      <RapportsContent />
    </Suspense>
  )
}

function RapportsLoading() {
  return (
    <div className="p-6 lg:p-8">
      <div className="h-8 w-48 bg-secondary animate-pulse rounded-lg mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 bg-secondary animate-pulse rounded-lg" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-72 bg-secondary animate-pulse rounded-lg" />
        ))}
      </div>
    </div>
  )
}
