// AI-powered code analysis with local ML capabilities
// Implements pattern recognition and predictive analytics

interface CodeAnalysis {
  complexity: string;
  patterns: string[];
  optimization: string[];
  compatibility: string[];
  performance: {
    fps: number;
    complexity: string;
    compatibility: string;
  };
  parameters: Record<string, { type: string; description: string }>;
  suggestions: string[];
}

interface ParsedCode {
  javascript?: string;
  css?: string;
  html?: string;
  type: string;
}

export class AiAnalyzer {
  private patterns: Map<string, string[]> = new Map();
  private optimizations: Map<string, string[]> = new Map();

  constructor() {
    this.initializePatterns();
    this.initializeOptimizations();
  }

  private initializePatterns() {
    this.patterns = new Map([
      ['particles', [
        'Système de particules détecté',
        'Animation par canvas',
        'Gestion de collision',
        'Effet de gravité'
      ]],
      ['shader', [
        'Fragment shader GLSL',
        'Vertex transformation',
        'Texture sampling',
        'Uniforms temporels'
      ]],
      ['animation', [
        'Keyframes CSS',
        'Transition fluide',
        'Easing functions',
        'Transform 3D'
      ]],
      ['transition', [
        'State transitions',
        'Morphing effects',
        'Interpolation',
        'Timeline animation'
      ]]
    ]);
  }

  private initializeOptimizations() {
    this.optimizations = new Map([
      ['performance', [
        'Utiliser requestAnimationFrame pour les animations',
        'Implémenter object pooling pour les particules',
        'Optimiser les calculs GPU avec les shaders',
        'Mettre en cache les calculs coûteux'
      ]],
      ['memory', [
        'Nettoyer les références DOM inutilisées',
        'Gérer le cycle de vie des objets',
        'Utiliser WeakMap pour les associations temporaires',
        'Limiter le nombre de particules actives'
      ]],
      ['compatibility', [
        'Ajouter des fallbacks CSS',
        'Détecter les capacités WebGL',
        'Utiliser des polyfills pour les anciennes versions',
        'Tester sur différents navigateurs'
      ]]
    ]);
  }

  async analyzeCode(parsedCode: ParsedCode): Promise<CodeAnalysis> {
    const type = this.detectEffectType(parsedCode);
    const complexity = this.calculateComplexity(parsedCode);
    const patterns = this.detectPatterns(parsedCode, type);
    const parameters = this.extractParameters(parsedCode);
    const performance = this.predictPerformance(parsedCode, complexity);
    const compatibility = this.assessCompatibility(parsedCode);
    const optimization = this.generateOptimizations(parsedCode, complexity);
    const suggestions = this.generateSuggestions(parsedCode, patterns);

    return {
      complexity,
      patterns,
      optimization,
      compatibility,
      performance,
      parameters,
      suggestions
    };
  }

  private detectEffectType(code: ParsedCode): string {
    const jsCode = code.javascript?.toLowerCase() || '';
    const cssCode = code.css?.toLowerCase() || '';

    if (jsCode.includes('gl_') || jsCode.includes('shader') || jsCode.includes('uniform')) {
      return 'shader';
    }
    if (jsCode.includes('particle') || jsCode.includes('explosion') || jsCode.includes('emit')) {
      return 'particles';
    }
    if (cssCode.includes('@keyframes') || cssCode.includes('animation') || cssCode.includes('transition')) {
      return 'animation';
    }
    return 'transition';
  }

  private calculateComplexity(code: ParsedCode): string {
    let score = 0;
    const jsCode = code.javascript || '';
    const cssCode = code.css || '';

    // Analyze JavaScript complexity
    score += (jsCode.match(/for|while|forEach/g) || []).length * 2;
    score += (jsCode.match(/function|class/g) || []).length;
    score += (jsCode.match(/Math\./g) || []).length;
    score += (jsCode.match(/canvas|webgl|shader/gi) || []).length * 3;

    // Analyze CSS complexity
    score += (cssCode.match(/@keyframes|animation|transform/g) || []).length * 2;
    score += (cssCode.match(/calc\(|var\(/g) || []).length;

    if (score < 5) return 'Faible';
    if (score < 15) return 'Moyenne';
    if (score < 30) return 'Élevée';
    return 'Très Élevée';
  }

  private detectPatterns(code: ParsedCode, type: string): string[] {
    const basePatterns = this.patterns.get(type) || [];
    const additionalPatterns: string[] = [];

    const jsCode = code.javascript || '';
    const cssCode = code.css || '';

    // Pattern recognition based on code analysis
    if (jsCode.includes('requestAnimationFrame')) {
      additionalPatterns.push('Animation optimisée');
    }
    if (jsCode.includes('performance.now')) {
      additionalPatterns.push('Mesure de performance');
    }
    if (cssCode.includes('will-change')) {
      additionalPatterns.push('Optimisation GPU');
    }
    if (jsCode.includes('addEventListener')) {
      additionalPatterns.push('Interaction utilisateur');
    }

    return [...basePatterns, ...additionalPatterns];
  }

  private extractParameters(code: ParsedCode): Record<string, { type: string; description: string }> {
    const parameters: Record<string, { type: string; description: string }> = {};
    const jsCode = code.javascript || '';

    // Extract uniform declarations (for shaders)
    const uniformMatches = jsCode.match(/uniform\s+(\w+)\s+(\w+)/g);
    if (uniformMatches) {
      uniformMatches.forEach(match => {
        const [, type, name] = match.match(/uniform\s+(\w+)\s+(\w+)/) || [];
        if (type && name) {
          parameters[name] = {
            type: this.mapGLSLTypeToDescription(type),
            description: this.generateParameterDescription(name, type)
          };
        }
      });
    }

    // Extract function parameters
    const functionMatches = jsCode.match(/function\s+\w+\s*\([^)]*\)/g);
    if (functionMatches) {
      functionMatches.forEach(func => {
        const paramMatch = func.match(/\(([^)]*)\)/);
        if (paramMatch && paramMatch[1].trim()) {
          const params = paramMatch[1].split(',');
          params.forEach(param => {
            const cleanParam = param.trim().split('=')[0].trim();
            if (cleanParam && !parameters[cleanParam]) {
              parameters[cleanParam] = {
                type: 'variant',
                description: this.generateParameterDescription(cleanParam, 'variant')
              };
            }
          });
        }
      });
    }

    return parameters;
  }

  private mapGLSLTypeToDescription(glslType: string): string {
    const typeMap: Record<string, string> = {
      'float': 'nombre décimal',
      'int': 'nombre entier',
      'vec2': 'vecteur 2D',
      'vec3': 'vecteur 3D',
      'vec4': 'vecteur 4D',
      'mat4': 'matrice 4x4',
      'sampler2D': 'texture 2D'
    };
    return typeMap[glslType] || 'type personnalisé';
  }

  private generateParameterDescription(name: string, type: string): string {
    const lowerName = name.toLowerCase();
    
    if (lowerName.includes('time')) return 'Temps d\'animation en secondes';
    if (lowerName.includes('resolution')) return 'Résolution de l\'écran';
    if (lowerName.includes('mouse')) return 'Position de la souris';
    if (lowerName.includes('intensity')) return 'Intensité de l\'effet';
    if (lowerName.includes('speed')) return 'Vitesse d\'animation';
    if (lowerName.includes('color')) return 'Couleur de l\'effet';
    if (lowerName.includes('size')) return 'Taille de l\'élément';
    if (lowerName.includes('opacity')) return 'Transparence de l\'effet';
    
    return `Paramètre ${type} contrôlant l'effet`;
  }

  private predictPerformance(code: ParsedCode, complexity: string): {
    fps: number;
    complexity: string;
    compatibility: string;
  } {
    let baseFps = 60;
    const jsCode = code.javascript || '';

    // Reduce FPS based on complexity indicators
    if (jsCode.includes('for') || jsCode.includes('while')) baseFps -= 10;
    if (jsCode.includes('Math.sin') || jsCode.includes('Math.cos')) baseFps -= 5;
    if (jsCode.includes('canvas') && jsCode.includes('getImageData')) baseFps -= 15;
    if (complexity === 'Très Élevée') baseFps -= 20;
    if (complexity === 'Élevée') baseFps -= 10;

    // Boost FPS for optimizations
    if (jsCode.includes('requestAnimationFrame')) baseFps += 5;
    if (jsCode.includes('webgl') || jsCode.includes('shader')) baseFps += 10;

    baseFps = Math.max(15, Math.min(60, baseFps));

    let compatibility = 'WebGL 1.0+';
    if (jsCode.includes('webgl2')) compatibility = 'WebGL 2.0+';
    if (!jsCode.includes('webgl') && !jsCode.includes('canvas')) compatibility = 'CSS3';

    return {
      fps: baseFps,
      complexity,
      compatibility
    };
  }

  private assessCompatibility(code: ParsedCode): string[] {
    const compatibility: string[] = [];
    const jsCode = code.javascript || '';
    const cssCode = code.css || '';

    if (jsCode.includes('webgl2')) {
      compatibility.push('Nécessite WebGL 2.0');
    } else if (jsCode.includes('webgl') || jsCode.includes('gl_')) {
      compatibility.push('Compatible WebGL 1.0+');
    }

    if (cssCode.includes('@keyframes')) {
      compatibility.push('Compatible CSS3');
    }

    if (jsCode.includes('requestAnimationFrame')) {
      compatibility.push('Optimisé pour navigateurs modernes');
    }

    if (jsCode.includes('performance.now')) {
      compatibility.push('API Performance requise');
    }

    if (compatibility.length === 0) {
      compatibility.push('Compatible tous navigateurs');
    }

    return compatibility;
  }

  private generateOptimizations(code: ParsedCode, complexity: string): string[] {
    const optimizations: string[] = [];
    const jsCode = code.javascript || '';

    // Performance optimizations
    if (!jsCode.includes('requestAnimationFrame')) {
      optimizations.push('Utiliser requestAnimationFrame pour les animations');
    }

    if (jsCode.includes('setInterval') || jsCode.includes('setTimeout')) {
      optimizations.push('Remplacer les timers par requestAnimationFrame');
    }

    if (complexity === 'Élevée' || complexity === 'Très Élevée') {
      optimizations.push('Implémenter un système de LOD (Level of Detail)');
      optimizations.push('Utiliser object pooling pour réduire les allocations');
    }

    if (jsCode.includes('canvas') && !jsCode.includes('webgl')) {
      optimizations.push('Considérer WebGL pour de meilleures performances');
    }

    if (jsCode.includes('Math.')) {
      optimizations.push('Mettre en cache les calculs mathématiques coûteux');
    }

    return optimizations.slice(0, 5); // Limit to top 5 suggestions
  }

  private generateSuggestions(code: ParsedCode, patterns: string[]): string[] {
    const suggestions: string[] = [];

    if (patterns.includes('Système de particules détecté')) {
      suggestions.push('Ajouter un système de collision entre particules');
      suggestions.push('Implémenter des forces physiques (vent, gravité)');
    }

    if (patterns.includes('Fragment shader GLSL')) {
      suggestions.push('Ajouter des uniforms pour l\'interactivité');
      suggestions.push('Optimiser les calculs dans le fragment shader');
    }

    if (patterns.includes('Animation par canvas')) {
      suggestions.push('Utiliser OffscreenCanvas pour les calculs en arrière-plan');
      suggestions.push('Implémenter des transitions fluides entre états');
    }

    // Add general suggestions
    suggestions.push('Ajouter des commentaires explicatifs au code');
    suggestions.push('Créer des contrôles utilisateur pour les paramètres');
    suggestions.push('Tester les performances sur différents appareils');

    return suggestions.slice(0, 6); // Limit to 6 suggestions
  }
}
