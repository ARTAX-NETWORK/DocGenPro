import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Bolt, Code, Palette, Zap, ArrowRight, Play } from "lucide-react";
import ParticlesBackground from "@/components/particles-background";

export default function Landing() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <ParticlesBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bolt className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-gradient">DocGenPro 2.0</h1>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-muted-foreground hover:text-primary transition-colors">
                Fonctionnalités
              </a>
              <a href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">
                Tarifs
              </a>
              <Link href="/dashboard">
                <Button className="btn-glow" data-testid="button-start">
                  Commencer
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative pt-20">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-pulse-glow">
              <span className="text-gradient">DocGenPro</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto">
              Générez une documentation exceptionnelle pour vos effets spéciaux JavaScript/CSS 
              en quelques secondes avec l'IA intégrée
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link href="/dashboard">
                <Button size="lg" className="btn-glow text-lg px-8 py-4" data-testid="button-start-free">
                  <Zap className="mr-2 h-5 w-5" />
                  Commencer gratuitement
                </Button>
              </Link>
              <Link href="/creator">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-8 py-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                  data-testid="button-view-demo"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Voir la démo
                </Button>
              </Link>
            </div>

            {/* Feature Preview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16" id="features">
              <Card className="glass-card p-6 neon-border" data-testid="card-feature-automation">
                <Code className="h-12 w-12 text-primary mb-4 mx-auto" />
                <h3 className="text-xl font-semibold mb-2">Génération Automatisée</h3>
                <p className="text-muted-foreground">
                  IA locale analyse votre code et génère une documentation complète
                </p>
              </Card>
              <Card className="glass-card p-6 neon-border" data-testid="card-feature-design">
                <Palette className="h-12 w-12 text-secondary mb-4 mx-auto" />
                <h3 className="text-xl font-semibold mb-2">Design Personnalisable</h3>
                <p className="text-muted-foreground">
                  Templates adaptatifs avec rendu PDF/HTML professionnel
                </p>
              </Card>
              <Card className="glass-card p-6 neon-border" data-testid="card-feature-performance">
                <Bolt className="h-12 w-12 text-accent mb-4 mx-auto" />
                <h3 className="text-xl font-semibold mb-2">Performance Extrême</h3>
                <p className="text-muted-foreground">
                  Moteurs natifs ultra-rapides avec architecture DAAR
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Sections */}
      <section className="py-20 bg-muted/50" id="pricing">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8 text-gradient">
            Commencez Aujourd'hui
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Découvrez la puissance de la génération automatique de documentation 
            avec notre architecture DAAR et IA locale intégrée.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="btn-glow text-lg px-8 py-4" data-testid="button-get-started">
              <ArrowRight className="mr-2 h-5 w-5" />
              Commencer maintenant
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
