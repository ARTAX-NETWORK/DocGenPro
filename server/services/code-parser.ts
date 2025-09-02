import { Project } from "@shared/schema";

interface ParsedCode {
  javascript?: string;
  css?: string;
  html?: string;
  type: string;
  structure: {
    functions: string[];
    classes: string[];
    variables: string[];
    imports: string[];
  };
  complexity: {
    cyclomaticComplexity: number;
    linesOfCode: number;
    maintainabilityIndex: number;
  };
}

export class CodeParser {
  async parseProject(project: Project): Promise<ParsedCode> {
    const structure = this.analyzeCodeStructure(project);
    const complexity = this.calculateComplexity(project);

    return {
      javascript: project.jsCode || undefined,
      css: project.cssCode || undefined,
      html: project.htmlCode || undefined,
      type: project.type,
      structure,
      complexity
    };
  }

  private analyzeCodeStructure(project: Project): {
    functions: string[];
    classes: string[];
    variables: string[];
    imports: string[];
  } {
    const jsCode = project.jsCode || '';
    
    // Extract functions
    const functionRegex = /function\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g;
    const arrowFunctionRegex = /(?:const|let|var)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*=\s*(?:\([^)]*\)\s*=>|[^=]*=>\s*)/g;
    const functions = [
      ...this.extractMatches(jsCode, functionRegex, 1),
      ...this.extractMatches(jsCode, arrowFunctionRegex, 1)
    ];

    // Extract classes
    const classRegex = /class\s+([a-zA-Z_$][a-zA-Z0-9_$]*)/g;
    const classes = this.extractMatches(jsCode, classRegex, 1);

    // Extract variables
    const variableRegex = /(?:const|let|var)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)/g;
    const variables = this.extractMatches(jsCode, variableRegex, 1)
      .filter(name => !functions.includes(name)); // Exclude function declarations

    // Extract imports
    const importRegex = /import\s+(?:{[^}]*}|\*\s+as\s+\w+|\w+)\s+from\s+['"`]([^'"`]+)['"`]/g;
    const requireRegex = /require\s*\(\s*['"`]([^'"`]+)['"`]\s*\)/g;
    const imports = [
      ...this.extractMatches(jsCode, importRegex, 1),
      ...this.extractMatches(jsCode, requireRegex, 1)
    ];

    return {
      functions: Array.from(new Set(functions)),
      classes: Array.from(new Set(classes)),
      variables: Array.from(new Set(variables.slice(0, 10))), // Limit to first 10
      imports: Array.from(new Set(imports))
    };
  }

  private extractMatches(text: string, regex: RegExp, groupIndex: number): string[] {
    const matches: string[] = [];
    let match;
    
    while ((match = regex.exec(text)) !== null) {
      if (match[groupIndex]) {
        matches.push(match[groupIndex]);
      }
    }
    
    return matches;
  }

  private calculateComplexity(project: Project): {
    cyclomaticComplexity: number;
    linesOfCode: number;
    maintainabilityIndex: number;
  } {
    const jsCode = project.jsCode || '';
    const cssCode = project.cssCode || '';
    const htmlCode = project.htmlCode || '';

    // Calculate lines of code
    const linesOfCode = [jsCode, cssCode, htmlCode]
      .join('\n')
      .split('\n')
      .filter(line => line.trim().length > 0).length;

    // Calculate cyclomatic complexity (simplified)
    const cyclomaticComplexity = this.calculateCyclomaticComplexity(jsCode);

    // Calculate maintainability index (simplified)
    const maintainabilityIndex = this.calculateMaintainabilityIndex(
      cyclomaticComplexity,
      linesOfCode,
      jsCode
    );

    return {
      cyclomaticComplexity,
      linesOfCode,
      maintainabilityIndex
    };
  }

  private calculateCyclomaticComplexity(code: string): number {
    // Start with base complexity of 1
    let complexity = 1;
    
    // Decision points that increase complexity
    const decisionPatterns = [
      /\bif\b/g,
      /\belse\s+if\b/g,
      /\bwhile\b/g,
      /\bfor\b/g,
      /\bswitch\b/g,
      /\bcase\b/g,
      /\bcatch\b/g,
      /\b&&\b/g,
      /\b\|\|\b/g,
      /\?\s*[^:]*:/g // ternary operator
    ];

    decisionPatterns.forEach(pattern => {
      const matches = code.match(pattern);
      if (matches) {
        complexity += matches.length;
      }
    });

    return Math.min(complexity, 50); // Cap at 50 for practical purposes
  }

  private calculateMaintainabilityIndex(
    cyclomaticComplexity: number,
    linesOfCode: number,
    code: string
  ): number {
    // Simplified maintainability index calculation
    // Based on Halstead metrics and cyclomatic complexity
    
    const operators = (code.match(/[+\-*\/=<>!&|(){}[\];,.:?]/g) || []).length;
    const operands = (code.match(/\b[a-zA-Z_$][a-zA-Z0-9_$]*\b/g) || []).length;
    
    const halsteadVolume = operands > 0 ? 
      (operators + operands) * Math.log2(operators + operands) : 0;
    
    // Microsoft's maintainability index formula (simplified)
    const maintainabilityIndex = Math.max(0, Math.min(100,
      171 - 5.2 * Math.log(halsteadVolume) - 0.23 * cyclomaticComplexity - 16.2 * Math.log(linesOfCode)
    ));

    return Math.round(maintainabilityIndex);
  }

  // CSS-specific parsing methods
  private parseCSS(cssCode: string): {
    selectors: string[];
    properties: string[];
    animations: string[];
    mediaQueries: string[];
  } {
    const selectors = this.extractMatches(cssCode, /([.#]?[a-zA-Z_-][a-zA-Z0-9_-]*)\s*{/g, 1);
    const properties = this.extractMatches(cssCode, /([a-zA-Z-]+)\s*:/g, 1);
    const animations = this.extractMatches(cssCode, /@keyframes\s+([a-zA-Z_-][a-zA-Z0-9_-]*)/g, 1);
    const mediaQueries = this.extractMatches(cssCode, /@media\s*([^{]+)/g, 1);

    return {
      selectors: Array.from(new Set(selectors)),
      properties: Array.from(new Set(properties)),
      animations: Array.from(new Set(animations)),
      mediaQueries: Array.from(new Set(mediaQueries))
    };
  }

  // HTML-specific parsing methods
  private parseHTML(htmlCode: string): {
    elements: string[];
    ids: string[];
    classes: string[];
    attributes: string[];
  } {
    const elements = this.extractMatches(htmlCode, /<([a-zA-Z][a-zA-Z0-9]*)/g, 1);
    const ids = this.extractMatches(htmlCode, /id\s*=\s*["']([^"']+)["']/g, 1);
    const classes = this.extractMatches(htmlCode, /class\s*=\s*["']([^"']+)["']/g, 1)
      .flatMap(cls => cls.split(/\s+/))
      .filter(cls => cls.length > 0);
    const attributes = this.extractMatches(htmlCode, /([a-zA-Z-]+)\s*=/g, 1);

    return {
      elements: Array.from(new Set(elements)),
      ids: Array.from(new Set(ids)),
      classes: Array.from(new Set(classes)),
      attributes: Array.from(new Set(attributes))
    };
  }
}
