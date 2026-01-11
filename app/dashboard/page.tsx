"use client"

import { motion } from "framer-motion"
import { CarteKPI } from "@/components/dashboard/carte-kpi"
import { GraphiqueStatuts } from "@/components/dashboard/graphique-statuts"
import { GraphiqueCarburant } from "@/components/dashboard/graphique-carburant"
import { GraphiqueRevenus } from "@/components/dashboard/graphique-revenus"
import { ListeAlertes } from "@/components/dashboard/liste-alertes"
import { TableauVehiculesRecent } from "@/components/dashboard/tableau-vehicules-recent"
import { vehicules, donneesRevenusParMois } from "@/data/vehicules"
import { Car, CarFront, Key, TrendingUp, Euro } from "lucide-react"

export default function DashboardPage() {
  // Calculs des KPIs
  const totalVehicules = vehicules.length
  const vehiculesDisponibles = vehicules.filter((v) => v.statutVehicule === "disponible").length
  const vehiculesEnLocation = vehicules.filter((v) => v.statutVehicule === "en_location").length
  const tauxUtilisation = Math.round((vehiculesEnLocation / totalVehicules) * 100)
  const revenusMensuels = donneesRevenusParMois[donneesRevenusParMois.length - 1].revenus

  const kpis = [
    {
      titre: "Total véhicules",
      valeur: totalVehicules.toString(),
      icone: Car,
      tendance: "+2 ce mois",
      tendancePositive: true,
    },
    {
      titre: "Disponibles",
      valeur: vehiculesDisponibles.toString(),
      icone: CarFront,
      tendance: "Prêts à louer",
      tendancePositive: true,
    },
    {
      titre: "En location",
      valeur: vehiculesEnLocation.toString(),
      icone: Key,
      tendance: `${tauxUtilisation}% d'utilisation`,
      tendancePositive: tauxUtilisation > 50,
    },
    {
      titre: "Taux utilisation",
      valeur: `${tauxUtilisation}%`,
      icone: TrendingUp,
      tendance: "+5% vs mois dernier",
      tendancePositive: true,
    },
    {
      titre: "Revenus mensuels",
      valeur: `${(revenusMensuels / 1000).toFixed(1)}k€`,
      icone: Euro,
      tendance: "+12% vs mois dernier",
      tendancePositive: true,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      {/* KPI Cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
      >
        {kpis.map((kpi, index) => (
          <CarteKPI key={index} {...kpi} />
        ))}
      </motion.div>

      {/* Charts Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GraphiqueStatuts />
        <GraphiqueCarburant />
        <GraphiqueRevenus />
      </motion.div>

      {/* Alerts and Recent Vehicles */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <TableauVehiculesRecent />
        </div>
        <ListeAlertes />
      </motion.div>
    </motion.div>
  )
}
