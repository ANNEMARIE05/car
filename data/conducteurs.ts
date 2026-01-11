// Données fictives pour les conducteurs

export type StatutConducteur = "actif" | "inactif" | "suspendu"
export type TypeConducteur = "interne" | "externe" | "occasionnel"

export interface Document {
  type: string
  nom: string
  dateAjout: string
  url?: string
}

export interface Conducteur {
  id: string
  nom: string
  prenom: string
  telephone: string
  email: string
  numero_permis: string
  date_expiration_permis: string
  statut_conducteur: StatutConducteur
  photo_conducteur?: string
  type_conducteur: TypeConducteur
  documents: Document[]
  vehicule_assigne?: string
  date_embauche: string
  total_km: number
  incidents: number
}

export const conducteurs: Conducteur[] = [
  {
    id: "c1",
    nom: "Dupont",
    prenom: "Jean",
    telephone: "06 12 34 56 78",
    email: "jean.dupont@example.com",
    numero_permis: "123456789012",
    date_expiration_permis: "2027-06-15",
    statut_conducteur: "actif",
    type_conducteur: "interne",
    documents: [
      { type: "Permis", nom: "Permis de conduire", dateAjout: "2024-01-10" },
      { type: "Carte identité", nom: "CNI", dateAjout: "2024-01-10" },
    ],
    vehicule_assigne: "AB-123-CD",
    date_embauche: "2022-03-01",
    total_km: 45230,
    incidents: 0,
  },
  {
    id: "c2",
    nom: "Martin",
    prenom: "Marie",
    telephone: "06 23 45 67 89",
    email: "marie.martin@example.com",
    numero_permis: "234567890123",
    date_expiration_permis: "2026-03-20",
    statut_conducteur: "actif",
    type_conducteur: "interne",
    documents: [
      { type: "Permis", nom: "Permis de conduire", dateAjout: "2023-06-15" },
      { type: "Carte identité", nom: "CNI", dateAjout: "2023-06-15" },
      { type: "Justificatif", nom: "Attestation assurance", dateAjout: "2025-01-05" },
    ],
    vehicule_assigne: "MN-012-OP",
    date_embauche: "2021-09-15",
    total_km: 62100,
    incidents: 1,
  },
  {
    id: "c3",
    nom: "Durand",
    prenom: "Pierre",
    telephone: "06 34 56 78 90",
    email: "pierre.durand@example.com",
    numero_permis: "345678901234",
    date_expiration_permis: "2025-02-10",
    statut_conducteur: "actif",
    type_conducteur: "externe",
    documents: [{ type: "Permis", nom: "Permis de conduire", dateAjout: "2024-05-20" }],
    vehicule_assigne: "UV-678-WX",
    date_embauche: "2024-06-01",
    total_km: 12500,
    incidents: 0,
  },
  {
    id: "c4",
    nom: "Bernard",
    prenom: "Sophie",
    telephone: "06 45 67 89 01",
    email: "sophie.bernard@example.com",
    numero_permis: "456789012345",
    date_expiration_permis: "2028-11-30",
    statut_conducteur: "inactif",
    type_conducteur: "occasionnel",
    documents: [
      { type: "Permis", nom: "Permis de conduire", dateAjout: "2023-11-10" },
      { type: "Carte identité", nom: "CNI", dateAjout: "2023-11-10" },
    ],
    date_embauche: "2023-01-15",
    total_km: 8900,
    incidents: 0,
  },
  {
    id: "c5",
    nom: "Leroy",
    prenom: "Thomas",
    telephone: "06 56 78 90 12",
    email: "thomas.leroy@example.com",
    numero_permis: "567890123456",
    date_expiration_permis: "2025-01-05",
    statut_conducteur: "suspendu",
    type_conducteur: "interne",
    documents: [
      { type: "Permis", nom: "Permis de conduire", dateAjout: "2022-08-20" },
      { type: "Carte identité", nom: "CNI", dateAjout: "2022-08-20" },
    ],
    date_embauche: "2020-05-10",
    total_km: 98500,
    incidents: 3,
  },
  {
    id: "c6",
    nom: "Moreau",
    prenom: "Claire",
    telephone: "06 67 89 01 23",
    email: "claire.moreau@example.com",
    numero_permis: "678901234567",
    date_expiration_permis: "2029-04-15",
    statut_conducteur: "actif",
    type_conducteur: "interne",
    documents: [
      { type: "Permis", nom: "Permis de conduire", dateAjout: "2024-04-01" },
      { type: "Carte identité", nom: "CNI", dateAjout: "2024-04-01" },
      { type: "Médical", nom: "Certificat médical", dateAjout: "2025-01-02" },
    ],
    date_embauche: "2024-04-01",
    total_km: 15600,
    incidents: 0,
  },
]
