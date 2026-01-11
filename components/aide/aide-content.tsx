"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  HelpCircle,
  Search,
  BookOpen,
  MessageCircle,
  Video,
  FileText,
  Mail,
  Phone,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Info,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

const sectionsAide = [
  {
    id: "debuter",
    titre: "Débuter",
    description: "Guide de prise en main",
    icone: BookOpen,
    couleur: "bg-blue-500/10 border-blue-500/20 text-blue-600",
    articles: [
      {
        titre: "Premiers pas",
        description: "Découvrez comment utiliser l'application",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop",
      },
      {
        titre: "Configuration initiale",
        description: "Configurez votre compte et paramètres",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=200&fit=crop",
      },
      {
        titre: "Importer des données",
        description: "Importez vos véhicules et conducteurs",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop",
      },
    ],
  },
  {
    id: "vehicules",
    titre: "Véhicules",
    description: "Gestion de la flotte",
    icone: BookOpen,
    couleur: "bg-green-500/10 border-green-500/20 text-green-600",
    articles: [
      {
        titre: "Ajouter un véhicule",
        description: "Comment enregistrer un nouveau véhicule",
        image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=200&fit=crop",
      },
      {
        titre: "Suivi des kilomètres",
        description: "Enregistrer et suivre le kilométrage",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=200&fit=crop",
      },
      {
        titre: "Gestion des documents",
        description: "Organiser les documents des véhicules",
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=200&fit=crop",
      },
    ],
  },
  {
    id: "maintenance",
    titre: "Maintenance",
    description: "Entretiens et réparations",
    icone: BookOpen,
    couleur: "bg-orange-500/10 border-orange-500/20 text-orange-600",
    articles: [
      {
        titre: "Planifier un entretien",
        description: "Créer et gérer les entretiens",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=200&fit=crop",
      },
      {
        titre: "Alertes de maintenance",
        description: "Configurer les notifications",
        image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=200&fit=crop",
      },
      {
        titre: "Historique des coûts",
        description: "Suivre les dépenses de maintenance",
        image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=200&fit=crop",
      },
    ],
  },
  {
    id: "rapports",
    titre: "Rapports",
    description: "Analyses et statistiques",
    icone: FileText,
    couleur: "bg-purple-500/10 border-purple-500/20 text-purple-600",
    articles: [
      {
        titre: "Générer un rapport",
        description: "Créer des rapports personnalisés",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop",
      },
      {
        titre: "Exporter des données",
        description: "Exporter en PDF, Excel ou CSV",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=200&fit=crop",
      },
      {
        titre: "Tableaux de bord",
        description: "Comprendre les graphiques",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop",
      },
    ],
  },
]

const questionsFrequentes = [
  {
    question: "Comment réinitialiser mon mot de passe ?",
    reponse: "Allez dans Paramètres > Sécurité et cliquez sur 'Réinitialiser le mot de passe'.",
    categorie: "compte",
  },
  {
    question: "Comment ajouter plusieurs conducteurs en une fois ?",
    reponse: "Utilisez la fonction d'import CSV dans la section Conducteurs pour importer plusieurs conducteurs simultanément.",
    categorie: "conducteurs",
  },
  {
    question: "Comment configurer les alertes de maintenance ?",
    reponse: "Dans Paramètres > Notifications, vous pouvez configurer les seuils et fréquences des alertes de maintenance.",
    categorie: "maintenance",
  },
  {
    question: "Puis-je exporter mes données ?",
    reponse: "Oui, vous pouvez exporter vos données en PDF, Excel ou CSV depuis la section Rapports.",
    categorie: "rapports",
  },
  {
    question: "Comment modifier les informations d'un véhicule ?",
    reponse: "Cliquez sur le véhicule dans la liste, puis sur le bouton 'Modifier' pour éditer ses informations.",
    categorie: "vehicules",
  },
]

export function AideContent() {
  const [recherche, setRecherche] = useState("")
  const [sectionOuverte, setSectionOuverte] = useState<string | null>(null)
  const [faqOuverte, setFaqOuverte] = useState<number | null>(null)

  const articlesFiltres = sectionsAide.flatMap((section) =>
    section.articles.filter(
      (article) =>
        article.titre.toLowerCase().includes(recherche.toLowerCase()) ||
        article.description.toLowerCase().includes(recherche.toLowerCase()) ||
        section.titre.toLowerCase().includes(recherche.toLowerCase()),
    ),
  )

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-primary" />
            Aide & Support
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Trouvez des réponses à vos questions</p>
        </div>
      </div>

      {/* Barre de recherche */}
      <Card className="p-4 bg-card border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Rechercher dans l'aide..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            className="pl-10 h-12"
          />
        </div>
      </Card>

      {/* Contact rapide */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
          <Card className="p-6 bg-primary/5 border-primary/20 hover:bg-primary/10 transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Email</h3>
                <p className="text-sm text-muted-foreground">support@autofleet.com</p>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card className="p-6 bg-green-500/5 border-green-500/20 hover:bg-green-500/10 transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-sm bg-green-500/10 flex items-center justify-center">
                <Phone className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Téléphone</h3>
                <p className="text-sm text-muted-foreground">+33 1 23 45 67 89</p>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="p-6 bg-blue-500/5 border-blue-500/20 hover:bg-blue-500/10 transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-sm bg-blue-500/10 flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Chat</h3>
                <p className="text-sm text-muted-foreground">Disponible 24/7</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Sections d'aide */}
      {recherche === "" && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Sections d'aide</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {sectionsAide.map((section, index) => {
              const IconSection = section.icone
              return (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + index * 0.05 }}
                >
                  <Card
                    className={`p-6 ${section.couleur} hover:shadow-md transition-all cursor-pointer`}
                    onClick={() => setSectionOuverte(sectionOuverte === section.id ? null : section.id)}
                  >
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="w-16 h-16 rounded-sm bg-white/20 flex items-center justify-center">
                        <IconSection className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{section.titre}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{section.description}</p>
                      </div>
                      <ChevronRight
                        className={`w-5 h-5 transition-transform ${sectionOuverte === section.id ? "rotate-90" : ""}`}
                      />
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* Articles par section */}
          {sectionsAide.map((section) => {
            if (sectionOuverte !== section.id) return null
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4"
              >
                <h3 className="text-lg font-semibold text-foreground">{section.titre}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {section.articles.map((article, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="overflow-hidden border-border hover:shadow-md transition-all cursor-pointer">
                        <div className="relative h-32 bg-secondary">
                          <img
                            src={article.image}
                            alt={article.titre}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <h4 className="font-semibold text-foreground mb-1">{article.titre}</h4>
                          <p className="text-sm text-muted-foreground">{article.description}</p>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Résultats de recherche */}
      {recherche !== "" && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">
            Résultats de recherche ({articlesFiltres.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {articlesFiltres.length === 0 ? (
              <Card className="p-12 text-center col-span-full">
                <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">Aucun résultat trouvé</h3>
                <p className="text-muted-foreground text-sm">
                  Essayez avec d'autres mots-clés ou contactez notre support
                </p>
              </Card>
            ) : (
              articlesFiltres.map((article, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="overflow-hidden border-border hover:shadow-md transition-all cursor-pointer">
                    <div className="relative h-32 bg-secondary">
                      <img src={article.image} alt={article.titre} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-foreground mb-1">{article.titre}</h4>
                      <p className="text-sm text-muted-foreground">{article.description}</p>
                    </div>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </div>
      )}

      {/* FAQ */}
      {recherche === "" && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Questions fréquentes</h2>
          <div className="space-y-3">
            {questionsFrequentes.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
              >
                <Card className="border-border">
                  <button
                    onClick={() => setFaqOuverte(faqOuverte === index ? null : index)}
                    className="w-full p-4 flex items-center justify-between text-left hover:bg-secondary/30 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <Info className="w-5 h-5 text-primary shrink-0" />
                      <span className="font-medium text-foreground">{faq.question}</span>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 text-muted-foreground transition-transform shrink-0 ${faqOuverte === index ? "rotate-90" : ""}`}
                    />
                  </button>
                  {faqOuverte === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-4 pb-4 border-t border-border pt-4"
                    >
                      <p className="text-sm text-muted-foreground">{faq.reponse}</p>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Ressources supplémentaires */}
      {recherche === "" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-sm bg-primary/10 flex items-center justify-center">
                  <Video className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Tutoriels vidéo</h3>
                  <p className="text-sm text-muted-foreground">
                    Découvrez nos vidéos explicatives pour maîtriser l'application
                  </p>
                </div>
              </div>
              <Button variant="outline" className="bg-transparent">
                Voir les vidéos
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
