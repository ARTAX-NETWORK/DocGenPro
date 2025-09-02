import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, RotateCcw, Maximize2 } from "lucide-react";

interface EffectPreviewProps {
  jsCode?: string;
  cssCode?: string;
  htmlCode?: string;
  isPlaying?: boolean;
  onPlayToggle?: () => void;
}

export default function EffectPreview({
  jsCode = "",
  cssCode = "",
  htmlCode = "",
  isPlaying = true,
  onPlayToggle
}: EffectPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();
  const [currentEffect, setCurrentEffect] = useState<string>("default");

  useEffect(() => {
    if (isPlaying) {
      startAnimation();
    } else {
      stopAnimation();
    }

    return () => stopAnimation();
  }, [isPlaying, jsCode, cssCode]);

  const startAnimation = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 400;
    canvas.height = 400;

    let time = 0;

    const animate = () => {
      time += 0.016; // ~60fps

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Detect effect type from code
      if (jsCode.includes("shader") || jsCode.includes("gl_")) {
        renderShaderEffect(ctx, time);
        setCurrentEffect("shader");
      } else if (jsCode.includes("particle") || jsCode.includes("explosion")) {
        renderParticleEffect(ctx, time);
        setCurrentEffect("particles");
      } else if (cssCode.includes("@keyframes") || cssCode.includes("animation")) {
        renderAnimationEffect(ctx, time);
        setCurrentEffect("animation");
      } else {
        renderDefaultEffect(ctx, time);
        setCurrentEffect("default");
      }

      if (isPlaying) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animate();
  };

  const stopAnimation = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const renderShaderEffect = (ctx: CanvasRenderingContext2D, time: number) => {
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    
    // Create radial gradient simulating shader effect
    for (let i = 0; i < 3; i++) {
      const offset = i * 0.5;
      const gradient = ctx.createRadialGradient(
        centerX, centerY, 20 + offset * 40,
        centerX, centerY, 180 + offset * 60
      );
      
      const hue = (time * 50 + i * 120) % 360;
      gradient.addColorStop(0, `hsla(${hue}, 100%, 50%, 0.8)`);
      gradient.addColorStop(0.5, `hsla(${hue + 60}, 100%, 60%, 0.4)`);
      gradient.addColorStop(1, "transparent");
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    }

    // Add pulsing core
    const pulseSize = 40 + Math.sin(time * 3) * 20;
    const coreGradient = ctx.createRadialGradient(
      centerX, centerY, 0,
      centerX, centerY, pulseSize
    );
    coreGradient.addColorStop(0, "hsl(180, 100%, 50%)");
    coreGradient.addColorStop(1, "transparent");
    
    ctx.fillStyle = coreGradient;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  };

  const renderParticleEffect = (ctx: CanvasRenderingContext2D, time: number) => {
    // Simulate particle explosion
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    
    for (let i = 0; i < 50; i++) {
      const angle = (i / 50) * Math.PI * 2;
      const distance = (time % 2) * 150;
      const x = centerX + Math.cos(angle + time) * distance;
      const y = centerY + Math.sin(angle + time) * distance;
      
      const size = Math.max(1, 5 - distance / 30);
      const opacity = Math.max(0, 1 - distance / 150);
      
      ctx.save();
      ctx.globalAlpha = opacity;
      
      // Particle glow
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size * 3);
      gradient.addColorStop(0, "hsl(180, 100%, 50%)");
      gradient.addColorStop(1, "transparent");
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, size * 3, 0, Math.PI * 2);
      ctx.fill();
      
      // Particle core
      ctx.fillStyle = "hsl(330, 81%, 60%)";
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
    }
  };

  const renderAnimationEffect = (ctx: CanvasRenderingContext2D, time: number) => {
    // Simulate CSS animation
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    
    // Animated rings
    for (let i = 0; i < 5; i++) {
      const scale = 1 + Math.sin(time * 2 + i * 0.5) * 0.3;
      const radius = (i + 1) * 30 * scale;
      const opacity = 0.6 - i * 0.1;
      
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = `hsl(${180 + i * 30}, 100%, 50%)`;
      ctx.lineWidth = 3;
      
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();
      
      ctx.restore();
    }
  };

  const renderDefaultEffect = (ctx: CanvasRenderingContext2D, time: number) => {
    // Default cyberpunk-style effect
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    
    // Rotating gradient
    const gradient = ctx.createRadialGradient(
      centerX, centerY, 50,
      centerX, centerY, 200
    );
    gradient.addColorStop(0, "hsl(180, 100%, 50%)");
    gradient.addColorStop(0.5, "hsl(258, 84%, 60%)");
    gradient.addColorStop(1, "hsl(330, 81%, 60%)");
    
    ctx.save();
    ctx.globalAlpha = 0.8 + Math.sin(time * 2) * 0.2;
    ctx.translate(centerX, centerY);
    ctx.rotate(time * 0.5);
    ctx.translate(-centerX, -centerY);
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    ctx.restore();
  };

  const resetPreview = () => {
    stopAnimation();
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    if (isPlaying) {
      startAnimation();
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Preview Area */}
      <div className="flex-1 preview-area border-b border-border relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <canvas
            ref={canvasRef}
            className="max-w-full max-h-full border border-border rounded-lg"
            data-testid="effect-preview-canvas"
          />
        </div>
        
        <div className="absolute top-4 left-4">
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              onClick={onPlayToggle}
              className={isPlaying ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}
              data-testid="button-play-toggle"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={resetPreview}
              data-testid="button-reset-preview"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Badge variant="outline" className="text-xs">
              {isPlaying ? "En cours" : "Arrêté"}
            </Badge>
          </div>
        </div>

        <div className="absolute top-4 right-4">
          <Badge className="text-xs">
            {currentEffect}
          </Badge>
        </div>
      </div>

      {/* Documentation Preview */}
      <div className="h-1/2 bg-muted p-6 overflow-auto">
        <h3 className="text-lg font-semibold mb-4 text-gradient">Documentation Générée</h3>
        <div className="space-y-4 text-sm">
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-primary">Effet Détecté</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-2">
                Type: <span className="text-foreground font-medium">{currentEffect}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-xs">
                  {jsCode.includes("webgl") ? "WebGL" : "Canvas 2D"}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {cssCode.includes("@keyframes") ? "CSS Animé" : "Statique"}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Temps Réel
                </Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Performance Estimée</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span>FPS Estimé</span>
                  <span className="text-green-400">60 FPS</span>
                </div>
                <div className="flex justify-between">
                  <span>Complexité GPU</span>
                  <span className="text-yellow-400">
                    {jsCode.includes("shader") ? "Élevée" : "Moyenne"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Compatibilité</span>
                  <span className="text-primary">
                    {jsCode.includes("webgl") ? "WebGL 1.0+" : "Tous navigateurs"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
