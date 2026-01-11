export type StatutMaintenance = "planifiee" | "en_cours" | "terminee" | "annulee" | "en_retard"
export type TypeEntretien =
  | "vidange"
  | "revision"
  | "freins"
  | "pneus"
  | "climatisation"
  | "distribution"
  | "carrosserie"
  | "autre"
export type PrioriteAlerte = "haute" | "moyenne" | "basse"

export interface Maintenance {
  id: string
  reference_maintenance: string
  vehicule_id: string
  immatriculation: string
  marque_modele: string
  type_entretien: TypeEntretien
  description_entretien: string
  statut_maintenance: StatutMaintenance
  date_prevue: string
  date_realisation?: string
  kilometrage_prevu: number
  kilometrage_reel?: number
  cout_estime: number
  cout_reel?: number
  garage: string
  responsable: string
  temps_immobilisation: number // en jours
  notifier_avant_jours: number
  notifier_avant_km: number
  pieces_changees?: string[]
  observations?: string
  documents_facture?: string[]
  photos_intervention?: string[]
}

export interface AlerteMaintenance {
  id: string
  type: "date" | "km" | "retard" | "budget"
  priorite: PrioriteAlerte
  vehicule_id: string
  immatriculation: string
  message: string
  date_alerte: string
  maintenance_id?: string
}

export const maintenances: Maintenance[] = [
  {
    id: "m1",
    reference_maintenance: "MAINT-2026-001",
    vehicule_id: "v1",
    immatriculation: "AB-123-CD",
    marque_modele: "Peugeot 3008",
    type_entretien: "vidange",
    description_entretien: "Vidange huile moteur + remplacement filtres (huile, air, habitacle)",
    statut_maintenance: "planifiee",
    date_prevue: "2026-01-25",
    kilometrage_prevu: 60000,
    cout_estime: 220,
    garage: "Garage Central Paris",
    responsable: "Marc Duval",
    temps_immobilisation: 1,
    notifier_avant_jours: 7,
    notifier_avant_km: 500,
  },
  {
    id: "m2",
    reference_maintenance: "MAINT-2026-002",
    vehicule_id: "v3",
    immatriculation: "IJ-789-KL",
    marque_modele: "Citroën C5 Aircross",
    type_entretien: "freins",
    description_entretien: "Remplacement plaquettes et disques de frein avant",
    statut_maintenance: "en_cours",
    date_prevue: "2026-01-10",
    date_realisation: "2026-01-11",
    kilometrage_prevu: 68000,
    kilometrage_reel: 67890,
    cout_estime: 650,
    garage: "Garage Central Marseille",
    responsable: "Pierre Martin",
    temps_immobilisation: 2,
    notifier_avant_jours: 5,
    notifier_avant_km: 1000,
    pieces_changees: ["Plaquettes avant Bosch", "Disques avant Brembo"],
    observations: "Usure importante des disques, remplacement nécessaire",
  },
  {
    id: "m3",
    reference_maintenance: "MAINT-2025-089",
    vehicule_id: "v5",
    immatriculation: "QR-345-ST",
    marque_modele: "BMW Série 3",
    type_entretien: "distribution",
    description_entretien: "Remplacement kit de distribution complet",
    statut_maintenance: "terminee",
    date_prevue: "2025-10-15",
    date_realisation: "2025-10-20",
    kilometrage_prevu: 95000,
    kilometrage_reel: 98500,
    cout_estime: 850,
    cout_reel: 890,
    garage: "BMW Service Lille",
    responsable: "Jean Dupont",
    temps_immobilisation: 3,
    notifier_avant_jours: 14,
    notifier_avant_km: 2000,
    pieces_changees: ["Kit distribution complet", "Pompe à eau", "Galet tendeur"],
    observations: "Distribution changée avec pompe à eau par précaution",
    documents_facture: ["facture_dist_bmw.pdf"],
  },
  {
    id: "m4",
    reference_maintenance: "MAINT-2025-092",
    vehicule_id: "v7",
    immatriculation: "YZ-901-AB",
    marque_modele: "Mercedes Classe A",
    type_entretien: "carrosserie",
    description_entretien: "Réparation carrosserie suite accident (aile avant droite, pare-chocs)",
    statut_maintenance: "en_retard",
    date_prevue: "2025-12-20",
    kilometrage_prevu: 41200,
    cout_estime: 3200,
    garage: "Concession Mercedes Strasbourg",
    responsable: "Sophie Laurent",
    temps_immobilisation: 7,
    notifier_avant_jours: 3,
    notifier_avant_km: 0,
    observations: "En attente de pièces de rechange",
  },
  {
    id: "m5",
    reference_maintenance: "MAINT-2026-003",
    vehicule_id: "v2",
    immatriculation: "EF-456-GH",
    marque_modele: "Renault Megane E-Tech",
    type_entretien: "revision",
    description_entretien: "Révision annuelle véhicule électrique",
    statut_maintenance: "planifiee",
    date_prevue: "2026-02-15",
    kilometrage_prevu: 30000,
    cout_estime: 150,
    garage: "Renault Service Lyon",
    responsable: "Marc Duval",
    temps_immobilisation: 1,
    notifier_avant_jours: 10,
    notifier_avant_km: 500,
  },
  {
    id: "m6",
    reference_maintenance: "MAINT-2025-088",
    vehicule_id: "v6",
    immatriculation: "UV-678-WX",
    marque_modele: "Toyota Yaris",
    type_entretien: "pneus",
    description_entretien: "Remplacement 4 pneus été",
    statut_maintenance: "terminee",
    date_prevue: "2025-08-10",
    date_realisation: "2025-08-20",
    kilometrage_prevu: 30000,
    kilometrage_reel: 32100,
    cout_estime: 400,
    cout_reel: 380,
    garage: "Euromaster Nantes",
    responsable: "Pierre Martin",
    temps_immobilisation: 1,
    notifier_avant_jours: 7,
    notifier_avant_km: 1000,
    pieces_changees: ["4x Michelin Primacy 4 205/55 R16"],
    documents_facture: ["facture_pneus_toyota.pdf"],
  },
  {
    id: "m7",
    reference_maintenance: "MAINT-2026-004",
    vehicule_id: "v4",
    immatriculation: "MN-012-OP",
    marque_modele: "Volkswagen ID.4",
    type_entretien: "climatisation",
    description_entretien: "Recharge climatisation + vérification circuit",
    statut_maintenance: "planifiee",
    date_prevue: "2026-03-01",
    kilometrage_prevu: 20000,
    cout_estime: 120,
    garage: "VW Service Bordeaux",
    responsable: "Sophie Laurent",
    temps_immobilisation: 1,
    notifier_avant_jours: 7,
    notifier_avant_km: 500,
  },
  {
    id: "m8",
    reference_maintenance: "MAINT-2025-090",
    vehicule_id: "v8",
    immatriculation: "CD-234-EF",
    marque_modele: "Audi A4 Avant",
    type_entretien: "vidange",
    description_entretien: "Vidange + filtres",
    statut_maintenance: "terminee",
    date_prevue: "2025-09-01",
    date_realisation: "2025-09-05",
    kilometrage_prevu: 75000,
    kilometrage_reel: 78900,
    cout_estime: 230,
    cout_reel: 245,
    garage: "Audi Service Toulouse",
    responsable: "Jean Dupont",
    temps_immobilisation: 1,
    notifier_avant_jours: 7,
    notifier_avant_km: 500,
    pieces_changees: ["Huile 5W30 Castrol", "Filtre huile", "Filtre air"],
    documents_facture: ["facture_vidange_audi.pdf"],
  },
]

export const alertesMaintenance: AlerteMaintenance[] = [
  {
    id: "a1",
    type: "date",
    priorite: "haute",
    vehicule_id: "v1",
    immatriculation: "AB-123-CD",
    message: "Entretien vidange prévu dans 14 jours",
    date_alerte: "2026-01-11",
    maintenance_id: "m1",
  },
  {
    id: "a2",
    type: "retard",
    priorite: "haute",
    vehicule_id: "v7",
    immatriculation: "YZ-901-AB",
    message: "Réparation carrosserie en retard de 22 jours",
    date_alerte: "2026-01-11",
    maintenance_id: "m4",
  },
  {
    id: "a3",
    type: "km",
    priorite: "moyenne",
    vehicule_id: "v5",
    immatriculation: "QR-345-ST",
    message: "Prochain entretien dans 1500 km",
    date_alerte: "2026-01-11",
  },
  {
    id: "a4",
    type: "budget",
    priorite: "moyenne",
    vehicule_id: "v3",
    immatriculation: "IJ-789-KL",
    message: "Coût maintenance proche du budget estimé",
    date_alerte: "2026-01-10",
    maintenance_id: "m2",
  },
  {
    id: "a5",
    type: "date",
    priorite: "basse",
    vehicule_id: "v2",
    immatriculation: "EF-456-GH",
    message: "Révision annuelle prévue dans 35 jours",
    date_alerte: "2026-01-11",
    maintenance_id: "m5",
  },
]

export const typeEntretienConfig: Record<TypeEntretien, { label: string; couleur: string }> = {
  vidange: { label: "Vidange", couleur: "bg-blue-500/10 text-blue-600" },
  revision: { label: "Révision", couleur: "bg-green-500/10 text-green-600" },
  freins: { label: "Freins", couleur: "bg-orange-500/10 text-orange-600" },
  pneus: { label: "Pneus", couleur: "bg-purple-500/10 text-purple-600" },
  climatisation: { label: "Climatisation", couleur: "bg-cyan-500/10 text-cyan-600" },
  distribution: { label: "Distribution", couleur: "bg-red-500/10 text-red-600" },
  carrosserie: { label: "Carrosserie", couleur: "bg-pink-500/10 text-pink-600" },
  autre: { label: "Autre", couleur: "bg-gray-500/10 text-gray-600" },
}

export const statutMaintenanceConfig: Record<StatutMaintenance, { label: string; couleur: string }> = {
  planifiee: { label: "Planifiée", couleur: "bg-blue-500/10 text-blue-600" },
  en_cours: { label: "En cours", couleur: "bg-yellow-500/10 text-yellow-600" },
  terminee: { label: "Terminée", couleur: "bg-green-500/10 text-green-600" },
  annulee: { label: "Annulée", couleur: "bg-gray-500/10 text-gray-600" },
  en_retard: { label: "En retard", couleur: "bg-red-500/10 text-red-600" },
}

// Données pour les graphiques
export const donneesRepartitionType = [
  { type: "Vidange", nombre: 2 },
  { type: "Révision", nombre: 1 },
  { type: "Freins", nombre: 1 },
  { type: "Pneus", nombre: 1 },
  { type: "Climatisation", nombre: 1 },
  { type: "Distribution", nombre: 1 },
  { type: "Carrosserie", nombre: 1 },
]

export const donneesEvolutionCouts = [
  { mois: "Juil", cout: 1200 },
  { mois: "Août", cout: 850 },
  { mois: "Sep", cout: 1450 },
  { mois: "Oct", cout: 2100 },
  { mois: "Nov", cout: 980 },
  { mois: "Déc", cout: 3500 },
]

export const donneesVehiculesCouteux = [
  { vehicule: "YZ-901-AB", cout: 4150, marque: "Mercedes" },
  { vehicule: "QR-345-ST", cout: 4250, marque: "BMW" },
  { vehicule: "IJ-789-KL", cout: 2850, marque: "Citroën" },
  { vehicule: "CD-234-EF", cout: 2180, marque: "Audi" },
  { vehicule: "AB-123-CD", cout: 1450, marque: "Peugeot" },
]
