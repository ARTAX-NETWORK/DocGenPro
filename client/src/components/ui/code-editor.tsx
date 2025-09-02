import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Play, Square, RotateCcw } from "lucide-react";

interface CodeEditorProps {
  initialJavaScript?: string;
  initialCSS?: string;
  initialHTML?: string;
  onCodeChange?: (type: 'js' | 'css' | 'html', code: string) => void;
  onAnalysis?: (analysis: any) => void;
  isAnalyzing?: boolean;
}

export default function CodeEditor({
  initialJavaScript = "",
  initialCSS = "",
  initialHTML = "",
  onCodeChange,
  onAnalysis,
  isAnalyzing = false
}: CodeEditorProps) {
  const [activeTab, setActiveTab] = useState("js");
  const [jsCode, setJsCode] = useState(initialJavaScript);
  const [cssCode, setCssCode] = useState(initialCSS);
  const [htmlCode, setHtmlCode] = useState(initialHTML);
  const [aiInsights, setAiInsights] = useState<string[]>([]);

  useEffect(() => {
    setJsCode(initialJavaScript);
    setCssCode(initialCSS);
    setHtmlCode(initialHTML);
  }, [initialJavaScript, initialCSS, initialHTML]);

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
    onCodeChange?.(type, code);

    // Simulate AI insights based on code content
    updateAiInsights(type, code);
  };

  const updateAiInsights = (type: string, code: string) => {
    const insights: string[] = [];
    
    if (type === 'js') {
      if (code.includes('gl_') || code.includes('shader')) {
        insights.push('Shader WebGL détecté - Performance GPU optimale');
      }
      if (code.includes('requestAnimationFrame')) {
        insights.push('Animation optimisée détectée');
      }
      if (code.includes('Math.sin') || code.includes('Math.cos')) {
        insights.push('Calculs trigonométriques - Considérer la mise en cache');
      }
      if (code.includes('particle') || code.includes('explosion')) {
        insights.push('Système de particules identifié');
      }
    }
    
    if (type === 'css') {
      if (code.includes('@keyframes')) {
        insights.push('Animations CSS détectées');
      }
      if (code.includes('transform')) {
        insights.push('Transformations GPU-accélérées');
      }
    }

    setAiInsights(insights);
  };

  const sampleShaderCode = `// Shader d'effet lumineux avancé
precision mediump float;

uniform float time;
uniform vec2 resolution;
uniform vec2 mouse;

// Fonction de bruit procédural
float noise(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) 
                 * 43758.5453123);
}

void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    
    // Position normalisée centrée
    vec2 center = uv - 0.5;
    
    // Distance depuis le centre
    float dist = length(center);
    
    // Animation basée sur le temps
    float wave = sin(dist * 10.0 - time * 3.0) * 0.5 + 0.5;
    float pulse = sin(time * 2.0) * 0.3 + 0.7;
    
    // Effet de particules
    float particles = noise(uv * 50.0 + time);
    particles = smoothstep(0.7, 1.0, particles);
    
    // Couleur cyan électrique avec gradient
    vec3 cyan = vec3(0.0, 1.0, 1.0);
    vec3 violet = vec3(0.5, 0.0, 1.0);
    vec3 color = mix(cyan, violet, wave);
    
    // Application des effets
    color *= pulse;
    color += particles * 0.5;
    color *= (1.0 - dist * 0.8);
    
    gl_FragColor = vec4(color, 1.0);
}`;

  const sampleCSSCode = `.cyberpunk-effect {
  background: linear-gradient(45deg, 
    hsl(180, 100%, 50%), 
    hsl(258, 84%, 60%));
  animation: pulseGlow 2s ease-in-out infinite;
  filter: blur(0.5px) brightness(1.2);
}

@keyframes pulseGlow {
  0%, 100% { 
    transform: scale(1);
    opacity: 0.8;
  }
  50% { 
    transform: scale(1.05);
    opacity: 1;
  }
}`;

  const sampleHTMLCode = `<div class="effect-container">
  <canvas id="shaderCanvas" class="cyberpunk-effect"></canvas>
  <div class="overlay">
    <h2>Effet Cyberpunk</h2>
  </div>
</div>`;

  const loadSampleCode = () => {
    setJsCode(sampleShaderCode);
    setCssCode(sampleCSSCode);
    setHtmlCode(sampleHTMLCode);
    onCodeChange?.('js', sampleShaderCode);
    onCodeChange?.('css', sampleCSSCode);
    onCodeChange?.('html', sampleHTMLCode);
    updateAiInsights('js', sampleShaderCode);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Editor Tabs */}
      <div className="bg-muted border-b border-border">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex items-center justify-between px-4 py-2">
            <TabsList className="grid w-fit grid-cols-3">
              <TabsTrigger value="js" className="text-sm" data-testid="tab-javascript">
                <span className="mr-2">🟨</span>
                main.js
              </TabsTrigger>
              <TabsTrigger value="css" className="text-sm" data-testid="tab-css">
                <span className="mr-2">🔵</span>
                styles.css
              </TabsTrigger>
              <TabsTrigger value="html" className="text-sm" data-testid="tab-html">
                <span className="mr-2">🟧</span>
                index.html
              </TabsTrigger>
            </TabsList>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={loadSampleCode}
                data-testid="button-load-sample"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Sample
              </Button>
            </div>
          </div>
        </Tabs>
      </div>

      {/* Code Editor Area */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} className="h-full">
          <TabsContent value="js" className="h-full m-0">
            <textarea
              value={jsCode}
              onChange={(e) => handleCodeChange('js', e.target.value)}
              className="w-full h-full p-4 bg-gradient-to-br from-[hsl(228,84%,6%)] to-[hsl(228,84%,8%)] text-foreground font-mono text-sm border-none outline-none resize-none"
              placeholder="// Entrez votre code JavaScript ici..."
              data-testid="textarea-javascript"
            />
          </TabsContent>
          
          <TabsContent value="css" className="h-full m-0">
            <textarea
              value={cssCode}
              onChange={(e) => handleCodeChange('css', e.target.value)}
              className="w-full h-full p-4 bg-gradient-to-br from-[hsl(228,84%,6%)] to-[hsl(228,84%,8%)] text-foreground font-mono text-sm border-none outline-none resize-none"
              placeholder="/* Entrez votre code CSS ici... */"
              data-testid="textarea-css"
            />
          </TabsContent>
          
          <TabsContent value="html" className="h-full m-0">
            <textarea
              value={htmlCode}
              onChange={(e) => handleCodeChange('html', e.target.value)}
              className="w-full h-full p-4 bg-gradient-to-br from-[hsl(228,84%,6%)] to-[hsl(228,84%,8%)] text-foreground font-mono text-sm border-none outline-none resize-none"
              placeholder="<!-- Entrez votre code HTML ici... -->"
              data-testid="textarea-html"
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* AI Assistant Panel */}
      <Card className="h-32 bg-muted border-t border-border rounded-none">
        <div className="p-4 h-full">
          <div className="flex items-center space-x-2 mb-2">
            <Brain className="h-4 w-4 text-primary" />
            <h3 className="font-semibold text-sm">Assistant IA</h3>
            {isAnalyzing && (
              <Badge variant="outline" className="text-xs animate-pulse">
                Analyse en cours...
              </Badge>
            )}
          </div>
          
          <div className="space-y-1 overflow-y-auto max-h-16">
            {aiInsights.length > 0 ? (
              aiInsights.map((insight, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span className="text-xs text-muted-foreground">{insight}</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-muted-foreground">
                Commencez à taper du code pour obtenir des insights IA...
              </p>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
