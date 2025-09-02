import { Project } from "@shared/schema";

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

export class DocumentationGenerator {
  async generateDocumentation(
    project: Project, 
    analysis: CodeAnalysis, 
    format: string = 'html'
  ): Promise<string> {
    
    switch (format) {
      case 'pdf':
        return this.generatePDF(project, analysis);
      case 'markdown':
        return this.generateMarkdown(project, analysis);
      case 'html':
      default:
        return this.generateHTML(project, analysis);
    }
  }

  private generateHTML(project: Project, analysis: CodeAnalysis): string {
    return `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${project.name} - Documentation</title>
    <style>
        :root {
            --primary: hsl(180 100% 50%);
            --secondary: hsl(258 84% 60%);
            --accent: hsl(330 81% 60%);
            --background: hsl(228 84% 4%);
            --foreground: hsl(180 100% 90%);
            --muted: hsl(228 84% 10%);
        }
        
        body {
            font-family: 'Inter', system-ui, sans-serif;
            background: var(--background);
            color: var(--foreground);
            line-height: 1.6;
            margin: 0;
            padding: 2rem;
        }
        
        .container {
            max-width: 1000px;
            margin: 0 auto;
        }
        
        .header {
            text-align: center;
            margin-bottom: 3rem;
            padding: 2rem;
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            border-radius: 1rem;
            color: var(--background);
        }
        
        .section {
            background: var(--muted);
            border: 1px solid var(--primary);
            border-radius: 0.75rem;
            padding: 2rem;
            margin-bottom: 2rem;
            box-shadow: 0 0 20px hsla(180 100% 50% / 0.1);
        }
        
        .code-block {
            background: hsl(228 84% 6%);
            border: 1px solid var(--secondary);
            border-radius: 0.5rem;
            padding: 1.5rem;
            margin: 1rem 0;
            overflow-x: auto;
            font-family: 'Fira Code', monospace;
            font-size: 0.9rem;
        }
        
        .badge {
            display: inline-block;
            padding: 0.25rem 0.75rem;
            border-radius: 9999px;
            font-size: 0.8rem;
            font-weight: 600;
            margin: 0.25rem;
        }
        
        .badge-primary { background: hsla(180 100% 50% / 0.2); color: var(--primary); }
        .badge-secondary { background: hsla(258 84% 60% / 0.2); color: var(--secondary); }
        .badge-accent { background: hsla(330 81% 60% / 0.2); color: var(--accent); }
        
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;
            margin: 2rem 0;
        }
        
        .metric {
            background: var(--muted);
            border: 1px solid var(--primary);
            border-radius: 0.5rem;
            padding: 1.5rem;
            text-align: center;
        }
        
        .metric-value {
            font-size: 2rem;
            font-weight: bold;
            color: var(--primary);
        }
        
        .list {
            list-style: none;
            padding: 0;
        }
        
        .list li {
            padding: 0.5rem 0;
            border-bottom: 1px solid hsla(180 100% 50% / 0.1);
        }
        
        .list li:before {
            content: "▶";
            color: var(--primary);
            margin-right: 0.5rem;
        }
        
        h1 { color: var(--background); margin: 0; }
        h2 { color: var(--primary); border-bottom: 2px solid var(--primary); padding-bottom: 0.5rem; }
        h3 { color: var(--secondary); }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>${project.name}</h1>
            <p>${project.description || 'Documentation générée automatiquement par DocGenPro 2.0'}</p>
            <div>
                <span class="badge badge-primary">${project.type}</span>
                <span class="badge badge-secondary">${analysis.complexity}</span>
                <span class="badge badge-accent">${analysis.performance.fps} FPS</span>
            </div>
        </div>

        <div class="section">
            <h2>🎯 Vue d'ensemble</h2>
            <p>Cet effet visuel de type <strong>${project.type}</strong> présente une complexité <strong>${analysis.complexity.toLowerCase()}</strong> et est optimisé pour une performance de <strong>${analysis.performance.fps} FPS</strong>.</p>
            
            <h3>Patterns détectés</h3>
            <ul class="list">
                ${analysis.patterns.map(pattern => `<li>${pattern}</li>`).join('')}
            </ul>
        </div>

        <div class="section">
            <h2>⚡ Performance</h2>
            <div class="grid">
                <div class="metric">
                    <div class="metric-value">${analysis.performance.fps}</div>
                    <div>FPS Estimé</div>
                </div>
                <div class="metric">
                    <div class="metric-value">${analysis.complexity}</div>
                    <div>Complexité</div>
                </div>
                <div class="metric">
                    <div class="metric-value">${analysis.performance.compatibility}</div>
                    <div>Compatibilité</div>
                </div>
            </div>
        </div>

        ${Object.keys(analysis.parameters).length > 0 ? `
        <div class="section">
            <h2>🔧 Paramètres</h2>
            <div class="grid">
                ${Object.entries(analysis.parameters).map(([name, param]) => `
                <div class="metric">
                    <h3>${name}</h3>
                    <p><strong>Type:</strong> ${param.type}</p>
                    <p>${param.description}</p>
                </div>
                `).join('')}
            </div>
        </div>
        ` : ''}

        ${project.jsCode ? `
        <div class="section">
            <h2>📝 Code JavaScript</h2>
            <div class="code-block">
                <pre><code>${this.escapeHtml(project.jsCode)}</code></pre>
            </div>
        </div>
        ` : ''}

        ${project.cssCode ? `
        <div class="section">
            <h2>🎨 Code CSS</h2>
            <div class="code-block">
                <pre><code>${this.escapeHtml(project.cssCode)}</code></pre>
            </div>
        </div>
        ` : ''}

        ${project.htmlCode ? `
        <div class="section">
            <h2>🏗️ Structure HTML</h2>
            <div class="code-block">
                <pre><code>${this.escapeHtml(project.htmlCode)}</code></pre>
            </div>
        </div>
        ` : ''}

        <div class="section">
            <h2>🚀 Optimisations Recommandées</h2>
            <ul class="list">
                ${analysis.optimization.map(opt => `<li>${opt}</li>`).join('')}
            </ul>
        </div>

        <div class="section">
            <h2>💡 Suggestions d'Amélioration</h2>
            <ul class="list">
                ${analysis.suggestions.map(suggestion => `<li>${suggestion}</li>`).join('')}
            </ul>
        </div>

        <div class="section">
            <h2>🔧 Compatibilité</h2>
            <ul class="list">
                ${analysis.compatibility.map(compat => `<li>${compat}</li>`).join('')}
            </ul>
        </div>

        <div class="section">
            <h2>📊 Métadonnées</h2>
            <p><strong>Généré le:</strong> ${new Date().toLocaleDateString('fr-FR')}</p>
            <p><strong>Version DocGenPro:</strong> 2.0</p>
            <p><strong>Type d'analyse:</strong> IA Locale DAAR</p>
        </div>
    </div>
</body>
</html>`;
  }

  private generateMarkdown(project: Project, analysis: CodeAnalysis): string {
    return `# ${project.name}

${project.description || 'Documentation générée automatiquement par DocGenPro 2.0'}

## 🎯 Vue d'ensemble

- **Type:** ${project.type}
- **Complexité:** ${analysis.complexity}
- **Performance:** ${analysis.performance.fps} FPS
- **Compatibilité:** ${analysis.performance.compatibility}

### Patterns détectés
${analysis.patterns.map(pattern => `- ${pattern}`).join('\n')}

## ⚡ Performance

| Métrique | Valeur |
|----------|---------|
| FPS Estimé | ${analysis.performance.fps} |
| Complexité | ${analysis.complexity} |
| Compatibilité | ${analysis.performance.compatibility} |

${Object.keys(analysis.parameters).length > 0 ? `
## 🔧 Paramètres

${Object.entries(analysis.parameters).map(([name, param]) => `
### ${name}
- **Type:** ${param.type}
- **Description:** ${param.description}
`).join('')}
` : ''}

${project.jsCode ? `
## 📝 Code JavaScript

\`\`\`javascript
${project.jsCode}
\`\`\`
` : ''}

${project.cssCode ? `
## 🎨 Code CSS

\`\`\`css
${project.cssCode}
\`\`\`
` : ''}

${project.htmlCode ? `
## 🏗️ Structure HTML

\`\`\`html
${project.htmlCode}
\`\`\`
` : ''}

## 🚀 Optimisations Recommandées

${analysis.optimization.map(opt => `- ${opt}`).join('\n')}

## 💡 Suggestions d'Amélioration

${analysis.suggestions.map(suggestion => `- ${suggestion}`).join('\n')}

## 🔧 Compatibilité

${analysis.compatibility.map(compat => `- ${compat}`).join('\n')}

---

**Généré le:** ${new Date().toLocaleDateString('fr-FR')}  
**Version DocGenPro:** 2.0  
**Type d'analyse:** IA Locale DAAR
`;
  }

  private generatePDF(project: Project, analysis: CodeAnalysis): string {
    // In a real implementation, this would use a PDF generation library
    // For now, return a simple text representation
    return `PDF Documentation for ${project.name}

Generated on: ${new Date().toLocaleDateString('fr-FR')}

Project: ${project.name}
Type: ${project.type}
Complexity: ${analysis.complexity}
Performance: ${analysis.performance.fps} FPS

Patterns Detected:
${analysis.patterns.map(pattern => `• ${pattern}`).join('\n')}

Optimizations:
${analysis.optimization.map(opt => `• ${opt}`).join('\n')}

Suggestions:
${analysis.suggestions.map(suggestion => `• ${suggestion}`).join('\n')}

Generated by DocGenPro 2.0 - DAAR Architecture with Local AI`;
  }

  private escapeHtml(text: string): string {
    const div = { innerHTML: text } as any;
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
}
