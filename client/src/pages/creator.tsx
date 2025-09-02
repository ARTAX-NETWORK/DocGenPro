import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, useParams } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Wand2, Download, FileText, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import CodeEditor from "@/components/ui/code-editor";
import EffectPreview from "@/components/ui/effect-preview";
import { api } from "@/lib/api";

export default function Creator() {
  const { id } = useParams();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [projectName, setProjectName] = useState("Nouvel Effet");
  const [projectType, setProjectType] = useState<"particles" | "shader" | "animation" | "transition">("particles");
  const [jsCode, setJsCode] = useState("");
  const [cssCode, setCssCode] = useState("");
  const [htmlCode, setHtmlCode] = useState("");
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Load existing project if editing
  const { data: project, isLoading } = useQuery({
    queryKey: ["/api/projects", id],
    enabled: !!id,
  });

  // Mutations
  const createProjectMutation = useMutation({
    mutationFn: (data: any) => api.createProject(data),
    onSuccess: (newProject) => {
      toast({
        title: "Projet créé",
        description: "Votre effet a été créé avec succès.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      window.history.replaceState({}, "", `/creator/${(newProject as any).id}`);
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Impossible de créer le projet.",
        variant: "destructive",
      });
    },
  });

  const updateProjectMutation = useMutation({
    mutationFn: ({ id: projectId, ...data }: any) => api.updateProject(projectId, data),
    onSuccess: () => {
      toast({
        title: "Projet sauvegardé",
        description: "Vos modifications ont été enregistrées.",
      });
      setHasUnsavedChanges(false);
      queryClient.invalidateQueries({ queryKey: ["/api/projects", id] });
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Impossible de sauvegarder le projet.",
        variant: "destructive",
      });
    },
  });

  const analyzeProjectMutation = useMutation({
    mutationFn: (projectId: string) => api.analyzeProject(projectId),
    onSuccess: (data) => {
      toast({
        title: "Analyse terminée",
        description: "L'IA a analysé votre code avec succès.",
      });
    },
    onError: () => {
      toast({
        title: "Erreur d'analyse",
        description: "L'analyse IA a échoué.",
        variant: "destructive",
      });
    },
  });

  const generateDocMutation = useMutation({
    mutationFn: ({ projectId, format }: { projectId: string; format: string }) =>
      api.generateDocumentation(projectId, format),
    onSuccess: (documentation) => {
      toast({
        title: "Documentation générée",
        description: "La documentation a été créée avec succès.",
      });
      
      // Auto-download the documentation
      const doc = documentation as any;
      const blob = new Blob([doc.content], { 
        type: doc.format === 'pdf' ? 'application/pdf' : 'text/html' 
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${projectName}.${doc.format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },
    onError: () => {
      toast({
        title: "Erreur de génération",
        description: "Impossible de générer la documentation.",
        variant: "destructive",
      });
    },
  });

  // Load project data
  useEffect(() => {
    if (project) {
      const proj = project as any;
      setProjectName(proj.name);
      setProjectType(proj.type);
      setJsCode(proj.jsCode || "");
      setCssCode(proj.cssCode || "");
      setHtmlCode(proj.htmlCode || "");
      setHasUnsavedChanges(false);
    }
  }, [project]);

  const handleCodeChange = (type: 'js' | 'css' | 'html', code: string) => {
    switch (type) {
      case 'js':
        setJsCode(code);
        break;
      case 'css':
        setCssCode(code);
        break;
      case 'html':
        setHtmlCode(code);
        break;
    }
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    const projectData = {
      name: projectName,
      type: projectType,
      jsCode,
      cssCode,
      htmlCode,
      description: `Effet ${projectType} créé avec DocGenPro 2.0`,
    };

    if (id) {
      updateProjectMutation.mutate({ id, ...projectData });
    } else {
      createProjectMutation.mutate(projectData);
    }
  };

  const handleAnalyze = () => {
    if (!id) {
      toast({
        title: "Sauvegarde requise",
        description: "Veuillez d'abord sauvegarder votre projet.",
        variant: "destructive",
      });
      return;
    }
    analyzeProjectMutation.mutate(id);
  };

  const handleGenerateDocumentation = (format: string = "html") => {
    if (!id) {
      toast({
        title: "Sauvegarde requise",
        description: "Veuillez d'abord sauvegarder votre projet.",
        variant: "destructive",
      });
      return;
    }
    generateDocMutation.mutate({ projectId: id, format });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse-glow">
          <Sparkles className="h-12 w-12 text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" data-testid="button-back-dashboard">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Tableau de bord
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gradient">Créateur d'Effets</h1>
                {hasUnsavedChanges && (
                  <Badge variant="outline" className="text-xs ml-2">
                    Modifications non sauvegardées
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={projectName}
                onChange={(e) => {
                  setProjectName(e.target.value);
                  setHasUnsavedChanges(true);
                }}
                className="px-3 py-1 bg-input border border-border rounded text-sm"
                placeholder="Nom du projet"
                data-testid="input-project-name"
              />
              <select
                value={projectType}
                onChange={(e) => {
                  setProjectType(e.target.value as any);
                  setHasUnsavedChanges(true);
                }}
                className="px-3 py-1 bg-input border border-border rounded text-sm"
                data-testid="select-project-type"
              >
                <option value="particles">Particules</option>
                <option value="shader">Shader</option>
                <option value="animation">Animation</option>
                <option value="transition">Transition</option>
              </select>
              <Button
                variant="outline"
                size="sm"
                onClick={handleSave}
                disabled={createProjectMutation.isPending || updateProjectMutation.isPending}
                data-testid="button-save"
              >
                <Save className="mr-2 h-4 w-4" />
                Sauvegarder
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleAnalyze}
                disabled={!id || analyzeProjectMutation.isPending}
                data-testid="button-analyze"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                Analyser IA
              </Button>
              <Button
                className="btn-glow"
                onClick={() => handleGenerateDocumentation("html")}
                disabled={!id || generateDocMutation.isPending}
                data-testid="button-generate-doc"
              >
                <Wand2 className="mr-2 h-4 w-4" />
                Générer Documentation
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Editor */}
      <div className="flex-1 flex overflow-hidden">
        {/* Code Editor Panel */}
        <div className="w-1/2 border-r border-border">
          <CodeEditor
            initialJavaScript={jsCode}
            initialCSS={cssCode}
            initialHTML={htmlCode}
            onCodeChange={handleCodeChange}
            isAnalyzing={analyzeProjectMutation.isPending}
          />
        </div>

        {/* Preview & Documentation Panel */}
        <div className="w-1/2">
          <EffectPreview
            jsCode={jsCode}
            cssCode={cssCode}
            htmlCode={htmlCode}
            isPlaying={isPlaying}
            onPlayToggle={() => setIsPlaying(!isPlaying)}
          />
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="bg-muted border-t border-border px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">
              Actions rapides:
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleGenerateDocumentation("pdf")}
              disabled={!id || generateDocMutation.isPending}
              data-testid="button-export-pdf"
            >
              <FileText className="mr-2 h-4 w-4" />
              Export PDF
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleGenerateDocumentation("html")}
              disabled={!id || generateDocMutation.isPending}
              data-testid="button-export-html"
            >
              <Download className="mr-2 h-4 w-4" />
              Export HTML
            </Button>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>Status:</span>
            {generateDocMutation.isPending && (
              <Badge className="animate-pulse">Génération...</Badge>
            )}
            {analyzeProjectMutation.isPending && (
              <Badge className="animate-pulse">Analyse IA...</Badge>
            )}
            {(createProjectMutation.isPending || updateProjectMutation.isPending) && (
              <Badge className="animate-pulse">Sauvegarde...</Badge>
            )}
            {!generateDocMutation.isPending && !analyzeProjectMutation.isPending && 
             !createProjectMutation.isPending && !updateProjectMutation.isPending && (
              <Badge variant="outline">Prêt</Badge>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
