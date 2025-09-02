import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings, Palette, Zap, Brain, Download, Check, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SettingsModal({ open, onClose }: SettingsModalProps) {
  const { toast } = useToast();
  const [theme, setTheme] = useState("dark");
  const [autoSave, setAutoSave] = useState(true);
  const [aiEnabled, setAiEnabled] = useState(true);
  const [defaultFormat, setDefaultFormat] = useState("html");
  const [notifications, setNotifications] = useState(true);

  const handleSaveSettings = () => {
    toast({
      title: "Paramètres sauvegardés",
      description: "Vos préférences ont été enregistrées avec succès.",
    });
    onClose();
  };

  const handleReset = () => {
    setTheme("dark");
    setAutoSave(true);
    setAiEnabled(true);
    setDefaultFormat("html");
    setNotifications(true);
    toast({
      title: "Paramètres réinitialisés",
      description: "Les paramètres par défaut ont été restaurés.",
    });
  };

  const ToggleButton = ({ checked, onChange, label, description }: { 
    checked: boolean; 
    onChange: (checked: boolean) => void; 
    label: string; 
    description: string; 
  }) => (
    <div className="flex items-center justify-between">
      <div>
        <label className="text-sm font-medium">{label}</label>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Button 
        variant={checked ? "default" : "outline"} 
        size="sm"
        onClick={() => onChange(!checked)}
        className="w-20"
      >
        {checked ? (
          <>
            <Check className="mr-1 h-3 w-3" />
            ON
          </>
        ) : (
          <>
            <X className="mr-1 h-3 w-3" />
            OFF
          </>
        )}
      </Button>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5 text-primary" />
            <span>Paramètres DocGenPro</span>
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">Général</TabsTrigger>
            <TabsTrigger value="editor">Éditeur</TabsTrigger>
            <TabsTrigger value="ai">IA & Performance</TabsTrigger>
            <TabsTrigger value="export">Export</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Palette className="h-4 w-4" />
                  <span>Apparence</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-sm font-medium">Thème</label>
                    <p className="text-xs text-muted-foreground">Interface sombre ou claire</p>
                  </div>
                  <Select value={theme} onValueChange={setTheme}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dark">Sombre</SelectItem>
                      <SelectItem value="light">Clair</SelectItem>
                      <SelectItem value="auto">Auto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <ToggleButton
                  checked={notifications}
                  onChange={setNotifications}
                  label="Notifications"
                  description="Alertes système et toasts"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="editor" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-4 w-4" />
                  <span>Éditeur de Code</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ToggleButton
                  checked={autoSave}
                  onChange={setAutoSave}
                  label="Sauvegarde automatique"
                  description="Sauvegarde en cours de frappe"
                />

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Raccourcis clavier</label>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Sauvegarder</span>
                        <Badge variant="outline">Ctrl+S</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Analyser IA</span>
                        <Badge variant="outline">Ctrl+I</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Générer Doc</span>
                        <Badge variant="outline">Ctrl+G</Badge>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Extensions</label>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Coloration syntaxe</span>
                        <Badge className="bg-green-500/20 text-green-400">Actif</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Auto-complétion</span>
                        <Badge className="bg-green-500/20 text-green-400">Actif</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Détection erreurs</span>
                        <Badge className="bg-green-500/20 text-green-400">Actif</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-4 w-4" />
                  <span>Intelligence Artificielle</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ToggleButton
                  checked={aiEnabled}
                  onChange={setAiEnabled}
                  label="Assistant IA activé"
                  description="Analyse en temps réel du code"
                />

                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-muted p-4">
                    <h4 className="font-medium text-sm mb-2">Moteur DAAR</h4>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span>Status</span>
                        <Badge className="bg-green-500/20 text-green-400">Optimal</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Piliers actifs</span>
                        <span className="text-primary">6/6</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Uptime</span>
                        <span className="text-primary">99.9%</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="bg-muted p-4">
                    <h4 className="font-medium text-sm mb-2">Performance IA</h4>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span>Analyse</span>
                        <span className="text-primary">~50ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Prédictions</span>
                        <span className="text-primary">91% précision</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cache local</span>
                        <span className="text-primary">15MB</span>
                      </div>
                    </div>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="export" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Download className="h-4 w-4" />
                  <span>Export & Documentation</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-sm font-medium">Format par défaut</label>
                    <p className="text-xs text-muted-foreground">Format d'export automatique</p>
                  </div>
                  <Select value={defaultFormat} onValueChange={setDefaultFormat}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="html">HTML</SelectItem>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="markdown">Markdown</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <Card className="bg-muted p-3 text-center">
                    <h4 className="font-medium text-sm">Docs générées</h4>
                    <p className="text-2xl font-bold text-primary mt-1">18</p>
                    <p className="text-xs text-muted-foreground">ce mois</p>
                  </Card>
                  <Card className="bg-muted p-3 text-center">
                    <h4 className="font-medium text-sm">Téléchargements</h4>
                    <p className="text-2xl font-bold text-secondary mt-1">127</p>
                    <p className="text-xs text-muted-foreground">total</p>
                  </Card>
                  <Card className="bg-muted p-3 text-center">
                    <h4 className="font-medium text-sm">Taille moyenne</h4>
                    <p className="text-2xl font-bold text-accent mt-1">2.4MB</p>
                    <p className="text-xs text-muted-foreground">par doc</p>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-between pt-6 border-t border-border">
          <Button variant="outline" onClick={handleReset}>
            Réinitialiser
          </Button>
          <div className="flex space-x-3">
            <Button variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button onClick={handleSaveSettings} className="btn-glow">
              Sauvegarder
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}