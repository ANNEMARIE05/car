"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Eye, EyeOff, Car, ArrowRight, Mail, Lock } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function PageConnexion() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [motDePasse, setMotDePasse] = useState("")
  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false)
  const [erreurs, setErreurs] = useState<{ email?: string; motDePasse?: string }>({})
  const [enChargement, setEnChargement] = useState(false)

  const validerFormulaire = () => {
    const nouvellesErreurs: { email?: string; motDePasse?: string } = {}

    if (!email) {
      nouvellesErreurs.email = "L'email est requis"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nouvellesErreurs.email = "Format d'email invalide"
    }

    if (!motDePasse) {
      nouvellesErreurs.motDePasse = "Le mot de passe est requis"
    } else if (motDePasse.length < 6) {
      nouvellesErreurs.motDePasse = "Minimum 6 caractères"
    }

    setErreurs(nouvellesErreurs)
    return Object.keys(nouvellesErreurs).length === 0
  }

  const gererConnexion = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validerFormulaire()) return

    setEnChargement(true)

    // Simulation de connexion
    await new Promise((resolve) => setTimeout(resolve, 1500))

    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Illustration */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-accent/70" />

        <div className="relative z-10 flex flex-col justify-between p-12 text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <Car className="w-7 h-7" />
            </div>
            <span className="text-2xl font-bold tracking-tight">AutoFleet Pro</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-4xl xl:text-5xl font-bold leading-tight text-balance">
              Gérez votre flotte automobile avec simplicité
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-md leading-relaxed">
              Une solution complète pour suivre vos véhicules, optimiser vos coûts et maximiser votre rentabilité.
            </p>

            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold">500+</p>
                <p className="text-sm text-primary-foreground/70">Véhicules gérés</p>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <p className="text-3xl font-bold">98%</p>
                <p className="text-sm text-primary-foreground/70">Satisfaction client</p>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <p className="text-3xl font-bold">24/7</p>
                <p className="text-sm text-primary-foreground/70">Support actif</p>
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-sm text-primary-foreground/60"
          >
            © 2026 AutoFleet Pro. Tous droits réservés.
          </motion.p>
        </div>
      </motion.div>

      {/* Right side - Login form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-md space-y-8"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 justify-center mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Car className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">AutoFleet Pro</span>
          </div>

          <div className="space-y-2 text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Bienvenue</h2>
            <p className="text-muted-foreground">Connectez-vous pour accéder à votre tableau de bord</p>
          </div>

          <form onSubmit={gererConnexion} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Adresse email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="nom@entreprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-11 h-12 bg-secondary/50 border-border focus:bg-card transition-colors"
                />
              </div>
              <AnimatePresence mode="wait">
                {erreurs.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-sm text-destructive"
                  >
                    {erreurs.email}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-2">
              <Label htmlFor="motDePasse" className="text-sm font-medium">
                Mot de passe
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="motDePasse"
                  type={afficherMotDePasse ? "text" : "password"}
                  placeholder="••••••••"
                  value={motDePasse}
                  onChange={(e) => setMotDePasse(e.target.value)}
                  className="pl-11 pr-11 h-12 bg-secondary/50 border-border focus:bg-card transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setAfficherMotDePasse(!afficherMotDePasse)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {afficherMotDePasse ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <AnimatePresence mode="wait">
                {erreurs.motDePasse && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-sm text-destructive"
                  >
                    {erreurs.motDePasse}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border accent-primary" />
                <span className="text-sm text-muted-foreground">Se souvenir de moi</span>
              </label>
              <button type="button" className="text-sm text-primary hover:text-accent font-medium transition-colors">
                Mot de passe oublié ?
              </button>
            </div>

            <Button
              type="submit"
              disabled={enChargement}
              className="w-full h-12 text-base font-semibold group relative overflow-hidden"
            >
              <motion.span
                animate={enChargement ? { opacity: 0 } : { opacity: 1 }}
                className="flex items-center justify-center gap-2"
              >
                Se connecter
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.span>
              {enChargement && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                </motion.div>
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Pas encore de compte ?{" "}
            <button className="text-primary hover:text-accent font-medium transition-colors">Demander un accès</button>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
