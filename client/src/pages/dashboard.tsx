import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Plus, Settings, Bolt, FileText, Download, Star, Bomb, Lightbulb, CloudRain } from "lucide-react";
import { api } from "@/lib/api";
import SettingsModal from "@/components/ui/settings-modal";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ["/api/analytics/dashboard"],
  });

  const { data: projects = [], isLoading: projectsLoading } = useQuery({
    queryKey: ["/api/projects"],
  });

  const stats = (analytics as any)?.stats || {
    totalProjects: 0,
    publishedProjects: 0,
    totalDownloads: 0,
    satisfaction: 0
  };

  const recentActivity = (analytics as any)?.recentActivity || [];

  if (analyticsLoading || projectsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse-glow">
          <Bolt className="h-12 w-12 text-primary" />
        </div>
      </div>
    );
  }

  const getProjectIcon = (type: string) => {
    switch (type) {
      case 'particles': return <Bomb className="h-6 w-6" />;
      case 'shader': return <Lightbulb className="h-6 w-6" />;
      case 'animation': return <CloudRain className="h-6 w-6" />;
      default: return <Bolt className="h-6 w-6" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-500/20 text-green-400';
      case 'draft': return 'bg-yellow-500/20 text-yellow-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getActivityIcon = (event: string) => {
    switch (event) {
      case 'documentation_generated': return <FileText className="h-4 w-4" />;
      case 'download': return <Download className="h-4 w-4" />;
      case 'create': return <Plus className="h-4 w-4" />;
      default: return <Bolt className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" data-testid="button-back-home">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Retour
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gradient">Tableau de bord</h1>
            </div>
            <div className="flex items-center space-x-3">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setIsSettingsOpen(true)}
                data-testid="button-settings"
              >
                <Settings className="mr-2 h-4 w-4" />
                Paramètres
              </Button>
              <Link href="/creator">
                <Button className="btn-glow" data-testid="button-new-effect">
                  <Plus className="mr-2 h-4 w-4" />
                  Nouvel Effet
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="glass-card" data-testid="card-stat-effects">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Effets Créés</p>
                  <p className="text-3xl font-bold text-accent">{stats.totalProjects}</p>
                  <p className="text-sm text-green-400">+12% ce mois</p>
                </div>
                <Bolt className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card" data-testid="card-stat-documentation">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Documentation Générée</p>
                  <p className="text-3xl font-bold text-primary">{stats.publishedProjects}</p>
                  <p className="text-sm text-green-400">+8% ce mois</p>
                </div>
                <FileText className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card" data-testid="card-stat-downloads">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Téléchargements</p>
                  <p className="text-3xl font-bold text-secondary">{stats.totalDownloads || 120}</p>
                  <p className="text-sm text-green-400">+24% ce mois</p>
                </div>
                <Download className="h-8 w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card" data-testid="card-stat-satisfaction">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Satisfaction</p>
                  <p className="text-3xl font-bold text-green-400">{stats.satisfaction}%</p>
                  <p className="text-sm text-green-400">+3% ce mois</p>
                </div>
                <Star className="h-8 w-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Projects */}
          <div className="lg:col-span-2">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Projets Récents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {(projects as any[]).length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">Aucun projet pour le moment</p>
                      <Link href="/creator">
                        <Button data-testid="button-create-first-project">
                          <Plus className="mr-2 h-4 w-4" />
                          Créer votre premier projet
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    (projects as any[]).map((project: any) => (
                      <div
                        key={project.id}
                        className="flex items-center justify-between p-4 bg-muted rounded-lg border border-border hover:border-primary transition-colors cursor-pointer"
                        onClick={() => setLocation(`/creator/${project.id}`)}
                        data-testid={`project-card-${project.id}`}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white">
                            {getProjectIcon(project.type)}
                          </div>
                          <div>
                            <h3 className="font-semibold">{project.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {project.type} • Modifié {new Date(project.updatedAt).toLocaleDateString('fr-FR')}
                            </p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(project.status)}>
                          {project.status === 'published' ? 'Publié' : 'Brouillon'}
                        </Badge>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Activity Feed */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Activité Récente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    Aucune activité récente
                  </p>
                ) : (
                  recentActivity.slice(0, 5).map((activity: any, index: number) => (
                    <div key={activity.id || index} className="flex items-center space-x-3" data-testid={`activity-${index}`}>
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        {getActivityIcon(activity.event)}
                      </div>
                      <div>
                        <p className="text-sm">
                          {activity.event === 'documentation_generated' && 'Documentation générée'}
                          {activity.event === 'download' && 'Documentation téléchargée'}
                          {activity.event === 'create' && 'Nouvel effet créé'}
                          {activity.event === 'edit' && 'Projet modifié'}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(activity.createdAt).toLocaleString('fr-FR')}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <SettingsModal 
        open={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </div>
  );
}
