import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProjectSchema, insertDocumentationSchema } from "@shared/schema";
import { DaarEngine } from "./services/daar-engine";
import { AiAnalyzer } from "./services/ai-analyzer";
import { DocumentationGenerator } from "./services/documentation-generator";
import { CodeParser } from "./services/code-parser";

const daarEngine = new DaarEngine();
const aiAnalyzer = new AiAnalyzer();
const docGenerator = new DocumentationGenerator();
const codeParser = new CodeParser();

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Projects routes
  app.get("/api/projects", async (req, res) => {
    try {
      // For demo, use the demo user
      const projects = await storage.getProjectsByUser("demo-user-1");
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch project" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const validatedData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject({
        ...validatedData,
        userId: "demo-user-1" // For demo
      });
      
      // Track creation event
      await storage.createAnalyticsEvent({
        projectId: project.id,
        event: "create",
        metadata: { type: project.type }
      });

      res.status(201).json(project);
    } catch (error) {
      res.status(400).json({ error: "Invalid project data" });
    }
  });

  app.put("/api/projects/:id", async (req, res) => {
    try {
      const updates = req.body;
      const project = await storage.updateProject(req.params.id, updates);
      
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }

      // Track edit event
      await storage.createAnalyticsEvent({
        projectId: project.id,
        event: "edit",
        metadata: { fields: Object.keys(updates) }
      });

      res.json(project);
    } catch (error) {
      res.status(500).json({ error: "Failed to update project" });
    }
  });

  app.delete("/api/projects/:id", async (req, res) => {
    try {
      const success = await storage.deleteProject(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete project" });
    }
  });

  // AI Analysis route
  app.post("/api/projects/:id/analyze", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }

      // Parse code using DAAR methodology
      const parsedCode = await codeParser.parseProject(project);
      
      // AI analysis
      const analysis = await aiAnalyzer.analyzeCode(parsedCode);
      
      // Update project with analysis
      const updatedProject = await storage.updateProject(project.id, {
        metadata: {
          ...project.metadata,
          performance: analysis.performance,
          params: analysis.parameters
        }
      });

      res.json({ analysis, project: updatedProject });
    } catch (error) {
      res.status(500).json({ error: "Analysis failed" });
    }
  });

  // Documentation generation
  app.post("/api/projects/:id/documentation", async (req, res) => {
    try {
      const { format = "html" } = req.body;
      const project = await storage.getProject(req.params.id);
      
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }

      // Parse and analyze code
      const parsedCode = await codeParser.parseProject(project);
      const analysis = await aiAnalyzer.analyzeCode(parsedCode);
      
      // Generate documentation using DAAR engine
      const content = await docGenerator.generateDocumentation(project, analysis, format);
      
      const documentation = await storage.createDocumentation({
        projectId: project.id,
        title: `${project.name} - Documentation`,
        content,
        format,
        aiAnalysis: analysis
      });

      // Track generation event
      await storage.createAnalyticsEvent({
        projectId: project.id,
        event: "documentation_generated",
        metadata: { format }
      });

      res.json(documentation);
    } catch (error) {
      res.status(500).json({ error: "Documentation generation failed" });
    }
  });

  // Documentation routes
  app.get("/api/documentation/:id", async (req, res) => {
    try {
      const doc = await storage.getDocumentation(req.params.id);
      if (!doc) {
        return res.status(404).json({ error: "Documentation not found" });
      }
      res.json(doc);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch documentation" });
    }
  });

  app.get("/api/documentation/:id/download", async (req, res) => {
    try {
      const doc = await storage.getDocumentation(req.params.id);
      if (!doc) {
        return res.status(404).json({ error: "Documentation not found" });
      }

      await storage.updateDocumentationDownloadCount(doc.id);
      
      // Track download event
      await storage.createAnalyticsEvent({
        projectId: doc.projectId,
        event: "download",
        metadata: { format: doc.format }
      });

      const contentType = doc.format === 'pdf' ? 'application/pdf' : 'text/html';
      res.setHeader('Content-Type', contentType);
      res.setHeader('Content-Disposition', `attachment; filename="${doc.title}.${doc.format}"`);
      res.send(doc.content);
    } catch (error) {
      res.status(500).json({ error: "Download failed" });
    }
  });

  // Analytics dashboard
  app.get("/api/analytics/dashboard", async (req, res) => {
    try {
      // Get analytics for demo user
      const userAnalytics = await storage.getAnalyticsByUser("demo-user-1");
      const projects = await storage.getProjectsByUser("demo-user-1");
      
      const stats = {
        totalProjects: projects.length,
        publishedProjects: projects.filter(p => p.status === 'published').length,
        totalDownloads: userAnalytics.filter(e => e.event === 'download').length,
        satisfaction: 98 // Mock satisfaction score
      };

      const recentActivity = userAnalytics
        .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime())
        .slice(0, 10);

      res.json({ stats, recentActivity, projects });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });

  // Health check for DAAR engine
  app.get("/api/health", async (req, res) => {
    try {
      const health = await daarEngine.getSystemHealth();
      res.json(health);
    } catch (error) {
      res.status(500).json({ error: "System health check failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
