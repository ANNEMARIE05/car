// Données fictives pour les véhicules
export type StatutVehicule = "disponible" | "en_location" | "maintenance" | "hors_service"
export type TypeCarburant = "essence" | "diesel" | "electrique" | "hybride"
export type EtatCarrosserie = "excellent" | "bon" | "moyen" | "mauvais"

export interface Vehicule {
  id: string
  immatriculation: string
  marqueModele: string
  numeroChassis: string
  typeCarburant: TypeCarburant
  dateMiseCirculation: string
  kilometrageActuel: number
  // Suivi administratif
  assuranceInfo: string
  echeanceAssurance: string
  controleTechnique: string
  vignetteTaxe: string
  // État & disponibilité
  statutVehicule: StatutVehicule
  localisationActuelle: string
  niveauCarburant: number
  etatCarrosserie: EtatCarrosserie
  // Allocation / Location
  conducteurActuel?: string
  dateDebutAllocation?: string
  dateFinPrevue?: string
  coutAllocation?: number
  // Maintenance
  historiqueEntretiens: { date: string; description: string; cout: number }[]
  prochainEntretienDate: string
  prochainEntretienKm: number
  // Financier
  coutEntretienTotal: number
  revenusLocation: number
  rentabiliteVehicule: number
}

export const vehicules: Vehicule[] = [
  {
    id: "v1",
    immatriculation: "AB-123-CD",
    marqueModele: "Peugeot 3008",
    numeroChassis: "VF3MJEHZRJS123456",
    typeCarburant: "diesel",
    dateMiseCirculation: "2022-03-15",
    kilometrageActuel: 45230,
    assuranceInfo: "AXA Premium",
    echeanceAssurance: "2026-03-15",
    controleTechnique: "2026-09-20",
    vignetteTaxe: "2026-01-01",
    statutVehicule: "en_location",
    localisationActuelle: "Paris 8ème",
    niveauCarburant: 75,
    etatCarrosserie: "excellent",
    conducteurActuel: "Jean Dupont",
    dateDebutAllocation: "2025-12-01",
    dateFinPrevue: "2026-02-28",
    coutAllocation: 850,
    historiqueEntretiens: [
      { date: "2025-09-10", description: "Vidange + filtres", cout: 180 },
      { date: "2025-06-20", description: "Pneus neufs", cout: 520 },
    ],
    prochainEntretienDate: "2026-03-10",
    prochainEntretienKm: 60000,
    coutEntretienTotal: 1450,
    revenusLocation: 12500,
    rentabiliteVehicule: 76,
  },
  {
    id: "v2",
    immatriculation: "EF-456-GH",
    marqueModele: "Renault Megane E-Tech",
    numeroChassis: "VF1MEJEHZJS789012",
    typeCarburant: "electrique",
    dateMiseCirculation: "2023-06-20",
    kilometrageActuel: 28540,
    assuranceInfo: "MAIF Mobilité",
    echeanceAssurance: "2026-01-20",
    controleTechnique: "2027-06-20",
    vignetteTaxe: "2026-01-01",
    statutVehicule: "disponible",
    localisationActuelle: "Lyon Centre",
    niveauCarburant: 90,
    etatCarrosserie: "excellent",
    historiqueEntretiens: [{ date: "2025-10-05", description: "Révision annuelle", cout: 120 }],
    prochainEntretienDate: "2026-10-05",
    prochainEntretienKm: 50000,
    coutEntretienTotal: 320,
    revenusLocation: 8900,
    rentabiliteVehicule: 92,
  },
  {
    id: "v3",
    immatriculation: "IJ-789-KL",
    marqueModele: "Citroën C5 Aircross",
    numeroChassis: "VF7MCJEHZKS345678",
    typeCarburant: "hybride",
    dateMiseCirculation: "2021-11-10",
    kilometrageActuel: 67890,
    assuranceInfo: "Groupama Entreprise",
    echeanceAssurance: "2025-11-10",
    controleTechnique: "2025-11-10",
    vignetteTaxe: "2026-01-01",
    statutVehicule: "maintenance",
    localisationActuelle: "Garage Central Marseille",
    niveauCarburant: 30,
    etatCarrosserie: "bon",
    historiqueEntretiens: [
      { date: "2025-11-01", description: "Freins + disques", cout: 680 },
      { date: "2025-07-15", description: "Climatisation", cout: 350 },
      { date: "2025-02-20", description: "Vidange", cout: 150 },
    ],
    prochainEntretienDate: "2026-02-01",
    prochainEntretienKm: 80000,
    coutEntretienTotal: 2850,
    revenusLocation: 15600,
    rentabiliteVehicule: 65,
  },
  {
    id: "v4",
    immatriculation: "MN-012-OP",
    marqueModele: "Volkswagen ID.4",
    numeroChassis: "WVGZZZ5NZMW901234",
    typeCarburant: "electrique",
    dateMiseCirculation: "2024-01-05",
    kilometrageActuel: 15200,
    assuranceInfo: "Allianz EV Pro",
    echeanceAssurance: "2027-01-05",
    controleTechnique: "2028-01-05",
    vignetteTaxe: "2026-01-01",
    statutVehicule: "en_location",
    localisationActuelle: "Bordeaux Lac",
    niveauCarburant: 45,
    etatCarrosserie: "excellent",
    conducteurActuel: "Marie Martin",
    dateDebutAllocation: "2025-11-15",
    dateFinPrevue: "2026-05-15",
    coutAllocation: 950,
    historiqueEntretiens: [{ date: "2025-07-10", description: "Révision 10 000 km", cout: 95 }],
    prochainEntretienDate: "2026-07-10",
    prochainEntretienKm: 30000,
    coutEntretienTotal: 95,
    revenusLocation: 5700,
    rentabiliteVehicule: 98,
  },
  {
    id: "v5",
    immatriculation: "QR-345-ST",
    marqueModele: "BMW Série 3",
    numeroChassis: "WBAPH5C55BA567890",
    typeCarburant: "diesel",
    dateMiseCirculation: "2020-05-22",
    kilometrageActuel: 98500,
    assuranceInfo: "MMA Business",
    echeanceAssurance: "2026-05-22",
    controleTechnique: "2026-05-22",
    vignetteTaxe: "2026-01-01",
    statutVehicule: "disponible",
    localisationActuelle: "Lille Flandres",
    niveauCarburant: 60,
    etatCarrosserie: "bon",
    historiqueEntretiens: [
      { date: "2025-10-20", description: "Distribution", cout: 890 },
      { date: "2025-05-10", description: "Vidange + filtres", cout: 220 },
      { date: "2024-11-05", description: "Pneus hiver", cout: 680 },
    ],
    prochainEntretienDate: "2026-05-10",
    prochainEntretienKm: 110000,
    coutEntretienTotal: 4250,
    revenusLocation: 22300,
    rentabiliteVehicule: 71,
  },
  {
    id: "v6",
    immatriculation: "UV-678-WX",
    marqueModele: "Toyota Yaris",
    numeroChassis: "JTDKN3DU5A0123456",
    typeCarburant: "hybride",
    dateMiseCirculation: "2023-02-14",
    kilometrageActuel: 32100,
    assuranceInfo: "Direct Assurance",
    echeanceAssurance: "2026-02-14",
    controleTechnique: "2027-02-14",
    vignetteTaxe: "2026-01-01",
    statutVehicule: "en_location",
    localisationActuelle: "Nantes Centre",
    niveauCarburant: 85,
    etatCarrosserie: "excellent",
    conducteurActuel: "Pierre Durand",
    dateDebutAllocation: "2026-01-02",
    dateFinPrevue: "2026-01-31",
    coutAllocation: 450,
    historiqueEntretiens: [{ date: "2025-08-20", description: "Révision 30 000 km", cout: 165 }],
    prochainEntretienDate: "2026-08-20",
    prochainEntretienKm: 50000,
    coutEntretienTotal: 165,
    revenusLocation: 6800,
    rentabiliteVehicule: 88,
  },
  {
    id: "v7",
    immatriculation: "YZ-901-AB",
    marqueModele: "Mercedes Classe A",
    numeroChassis: "WDDZF4JB1NA789012",
    typeCarburant: "essence",
    dateMiseCirculation: "2022-09-08",
    kilometrageActuel: 41200,
    assuranceInfo: "Generali Premium",
    echeanceAssurance: "2026-09-08",
    controleTechnique: "2026-09-08",
    vignetteTaxe: "2026-01-01",
    statutVehicule: "hors_service",
    localisationActuelle: "Concession Mercedes Strasbourg",
    niveauCarburant: 10,
    etatCarrosserie: "moyen",
    historiqueEntretiens: [
      { date: "2025-12-15", description: "Accident - réparation carrosserie", cout: 3200 },
      { date: "2025-06-10", description: "Vidange", cout: 195 },
    ],
    prochainEntretienDate: "2026-01-30",
    prochainEntretienKm: 50000,
    coutEntretienTotal: 4150,
    revenusLocation: 11200,
    rentabiliteVehicule: 42,
  },
  {
    id: "v8",
    immatriculation: "CD-234-EF",
    marqueModele: "Audi A4 Avant",
    numeroChassis: "WAUZZZ8K9BA345678",
    typeCarburant: "diesel",
    dateMiseCirculation: "2021-07-19",
    kilometrageActuel: 78900,
    assuranceInfo: "Swiss Life Pro",
    echeanceAssurance: "2026-07-19",
    controleTechnique: "2025-07-19",
    vignetteTaxe: "2026-01-01",
    statutVehicule: "disponible",
    localisationActuelle: "Toulouse Blagnac",
    niveauCarburant: 55,
    etatCarrosserie: "bon",
    historiqueEntretiens: [
      { date: "2025-09-05", description: "Vidange + filtres", cout: 245 },
      { date: "2025-03-15", description: "Freins avant", cout: 520 },
    ],
    prochainEntretienDate: "2026-03-05",
    prochainEntretienKm: 90000,
    coutEntretienTotal: 2180,
    revenusLocation: 18900,
    rentabiliteVehicule: 78,
  },
]

// Données pour les graphiques
export const donneesRevenusParMois = [
  { mois: "Juil", revenus: 12500 },
  { mois: "Août", revenus: 15800 },
  { mois: "Sep", revenus: 14200 },
  { mois: "Oct", revenus: 16900 },
  { mois: "Nov", revenus: 18500 },
  { mois: "Déc", revenus: 21200 },
]

export const donneesCarburant = [
  { type: "Diesel", nombre: 3, couleur: "var(--chart-1)" },
  { type: "Électrique", nombre: 2, couleur: "var(--chart-2)" },
  { type: "Hybride", nombre: 2, couleur: "var(--chart-3)" },
  { type: "Essence", nombre: 1, couleur: "var(--chart-4)" },
]

export const donneesStatut = [
  { statut: "Disponible", nombre: 3, couleur: "var(--success)" },
  { statut: "En location", nombre: 3, couleur: "var(--chart-1)" },
  { statut: "Maintenance", nombre: 1, couleur: "var(--warning)" },
  { statut: "Hors service", nombre: 1, couleur: "var(--destructive)" },
]
