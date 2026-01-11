// Données fictives pour l'historique des actions système

export type TypeAction = "creation" | "modification" | "suppression" | "connexion" | "export"
export type EntiteAction = "vehicule" | "conducteur" | "utilisateur" | "parametre" | "rapport"

export interface ActionHistorique {
  id: string
  date_action: string
  type_action: TypeAction
  entite: EntiteAction
  reference: string
  utilisateur: string
  ip_action: string
  details?: {
    avant?: Record<string, unknown>
    apres?: Record<string, unknown>
    description?: string
  }
}

export const actionsHistorique: ActionHistorique[] = [
  {
    id: "h1",
    date_action: "2026-01-11T14:32:00",
    type_action: "modification",
    entite: "vehicule",
    reference: "AB-123-CD",
    utilisateur: "Admin Demo",
    ip_action: "192.168.1.45",
    details: {
      avant: { kilometrageActuel: 45000, statutVehicule: "disponible" },
      apres: { kilometrageActuel: 45230, statutVehicule: "en_location" },
      description: "Mise à jour du kilométrage et changement de statut",
    },
  },
  {
    id: "h2",
    date_action: "2026-01-11T11:15:00",
    type_action: "creation",
    entite: "conducteur",
    reference: "Pierre Durand",
    utilisateur: "Admin Demo",
    ip_action: "192.168.1.45",
    details: {
      apres: { nom: "Durand", prenom: "Pierre", telephone: "06 12 34 56 78" },
      description: "Nouveau conducteur ajouté au système",
    },
  },
  {
    id: "h3",
    date_action: "2026-01-10T16:45:00",
    type_action: "export",
    entite: "rapport",
    reference: "Rapport mensuel Dec 2025",
    utilisateur: "Marie Gestionnaire",
    ip_action: "192.168.1.102",
    details: {
      description: "Export PDF du rapport de revenus mensuel",
    },
  },
  {
    id: "h4",
    date_action: "2026-01-10T09:30:00",
    type_action: "connexion",
    entite: "utilisateur",
    reference: "Admin Demo",
    utilisateur: "Admin Demo",
    ip_action: "192.168.1.45",
    details: {
      description: "Connexion réussie au tableau de bord",
    },
  },
  {
    id: "h5",
    date_action: "2026-01-09T17:20:00",
    type_action: "suppression",
    entite: "vehicule",
    reference: "XY-999-ZZ",
    utilisateur: "Admin Demo",
    ip_action: "192.168.1.45",
    details: {
      avant: { marqueModele: "Fiat 500", immatriculation: "XY-999-ZZ" },
      description: "Véhicule retiré de la flotte",
    },
  },
  {
    id: "h6",
    date_action: "2026-01-09T14:10:00",
    type_action: "modification",
    entite: "parametre",
    reference: "Seuil entretien",
    utilisateur: "Admin Demo",
    ip_action: "192.168.1.45",
    details: {
      avant: { seuil_entretien_km: 10000 },
      apres: { seuil_entretien_km: 15000 },
      description: "Modification du seuil d'entretien kilométrique",
    },
  },
  {
    id: "h7",
    date_action: "2026-01-08T11:00:00",
    type_action: "creation",
    entite: "vehicule",
    reference: "CD-234-EF",
    utilisateur: "Marie Gestionnaire",
    ip_action: "192.168.1.102",
    details: {
      apres: { marqueModele: "Audi A4 Avant", immatriculation: "CD-234-EF" },
      description: "Nouveau véhicule ajouté à la flotte",
    },
  },
  {
    id: "h8",
    date_action: "2026-01-07T15:30:00",
    type_action: "modification",
    entite: "conducteur",
    reference: "Jean Dupont",
    utilisateur: "Admin Demo",
    ip_action: "192.168.1.45",
    details: {
      avant: { statut_conducteur: "inactif" },
      apres: { statut_conducteur: "actif" },
      description: "Réactivation du compte conducteur",
    },
  },
  {
    id: "h9",
    date_action: "2026-01-06T10:45:00",
    type_action: "export",
    entite: "rapport",
    reference: "Liste véhicules",
    utilisateur: "Admin Demo",
    ip_action: "192.168.1.45",
    details: {
      description: "Export Excel de la liste des véhicules",
    },
  },
  {
    id: "h10",
    date_action: "2026-01-05T09:00:00",
    type_action: "connexion",
    entite: "utilisateur",
    reference: "Marie Gestionnaire",
    utilisateur: "Marie Gestionnaire",
    ip_action: "192.168.1.102",
    details: {
      description: "Connexion réussie au tableau de bord",
    },
  },
]

export const utilisateurs = ["Admin Demo", "Marie Gestionnaire", "Pierre Comptable"]
