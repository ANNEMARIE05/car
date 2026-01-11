import { Suspense } from "react"
import { VehiculesContent } from "@/components/vehicules/vehicules-content"

export default function VehiculesPage() {
  return (
    <Suspense fallback={null}>
      <VehiculesContent />
    </Suspense>
  )
}
