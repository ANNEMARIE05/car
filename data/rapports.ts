// Données fictives pour les rapports

export interface DonneesUtilisation {
  mois: string
  taux: number
}

export interface DonneesRevenus {
  mois: string
  revenus: number
  depenses: number
}

export interface DonneesKmConducteur {
  conducteur: string
  km: number
  couleur: string
}

export interface DonneesIncidents {
  conducteur: string
  incidents: number
}

export const donneesUtilisation: DonneesUtilisation[] = [
  { mois: "Juil", taux: 72 },
  { mois: "Août", taux: 85 },
  { mois: "Sep", taux: 78 },
  { mois: "Oct", taux: 82 },
  { mois: "Nov", taux: 88 },
  { mois: "Déc", taux: 76 },
]

export const donneesRevenusDepenses: DonneesRevenus[] = [
  { mois: "Juil", revenus: 12500, depenses: 3200 },
  { mois: "Août", revenus: 15800, depenses: 4100 },
  { mois: "Sep", revenus: 14200, depenses: 3800 },
  { mois: "Oct", revenus: 16900, depenses: 4500 },
  { mois: "Nov", revenus: 18500, depenses: 3900 },
  { mois: "Déc", revenus: 21200, depenses: 5200 },
]

export const donneesKmConducteurs: DonneesKmConducteur[] = [
  { conducteur: "Jean D.", km: 45230, couleur: "var(--chart-1)" },
  { conducteur: "Marie M.", km: 62100, couleur: "var(--chart-2)" },
  { conducteur: "Pierre D.", km: 12500, couleur: "var(--chart-3)" },
  { conducteur: "Sophie B.", km: 8900, couleur: "var(--chart-4)" },
  { conducteur: "Thomas L.", km: 98500, couleur: "var(--chart-5)" },
  { conducteur: "Claire M.", km: 15600, couleur: "var(--primary)" },
]

export const donneesIncidentsConducteurs: DonneesIncidents[] = [
  { conducteur: "Thomas L.", incidents: 3 },
  { conducteur: "Marie M.", incidents: 1 },
  { conducteur: "Jean D.", incidents: 0 },
  { conducteur: "Pierre D.", incidents: 0 },
  { conducteur: "Sophie B.", incidents: 0 },
  { conducteur: "Claire M.", incidents: 0 },
]

export const resumeFinancier = {
  revenuTotal: 99100,
  depensesTotal: 24700,
  margeGlobale: 74400,
  tauxMarge: 75.1,
  revenuMoyen: 16517,
  depensesMoyennes: 4117,
}
