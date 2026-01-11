import { Suspense } from "react"
import { AideContent } from "@/components/aide/aide-content"

export default function AidePage() {
  return (
    <Suspense fallback={<div className="p-6 text-muted-foreground">Chargement...</div>}>
      <AideContent />
    </Suspense>
  )
}
