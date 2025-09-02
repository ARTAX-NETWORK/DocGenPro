import { type User, type InsertUser, type Project, type InsertProject, type Documentation, type InsertDocumentation, type Analytics } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Projects
  getProject(id: string): Promise<Project | undefined>;
  getProjectsByUser(userId: string): Promise<Project[]>;
  createProject(project: InsertProject & { userId: string }): Promise<Project>;
  updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;

  // Documentation
  getDocumentation(id: string): Promise<Documentation | undefined>;
  getDocumentationByProject(projectId: string): Promise<Documentation[]>;
  createDocumentation(doc: InsertDocumentation): Promise<Documentation>;
  updateDocumentationDownloadCount(id: string): Promise<void>;

  // Analytics
  createAnalyticsEvent(event: Omit<Analytics, 'id' | 'createdAt'>): Promise<Analytics>;
  getAnalyticsByProject(projectId: string): Promise<Analytics[]>;
  getAnalyticsByUser(userId: string): Promise<Analytics[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private documentation: Map<string, Documentation>;
  private analytics: Map<string, Analytics>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.documentation = new Map();
    this.analytics = new Map();

    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Create a demo user
    const demoUser: User = {
      id: "demo-user-1",
      username: "demo",
      password: "demo123",
      email: "demo@docgenpro.com",
      createdAt: new Date(),
    };
    this.users.set(demoUser.id, demoUser);

    // Create sample projects
    const sampleProjects: Project[] = [
      {
        id: "project-1",
        name: "Explosion Cinématique",
        description: "Effet de particules pour explosions réalistes",
        userId: demoUser.id,
        status: "published",
        type: "particles",
        jsCode: `// Système de particules pour explosion
class ExplosionSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
  }
  
  explode(x, y) {
    for(let i = 0; i < 100; i++) {
      this.particles.push(new Particle(x, y));
    }
  }
}`,
        cssCode: `.explosion {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, #ff6b35 0%, #f7931e 50%, transparent 100%);
  animation: explode 0.6s ease-out forwards;
}`,
        htmlCode: `<div class="explosion-container">
  <canvas id="explosionCanvas"></canvas>
</div>`,
        metadata: {
          performance: { fps: 60, complexity: "Moyenne", compatibility: "WebGL 1.0+" },
          params: {
            intensity: { type: "float", description: "Intensité de l'explosion" },
            particleCount: { type: "int", description: "Nombre de particules" }
          },
          tags: ["particles", "explosion", "animation"]
        },
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        id: "project-2",
        name: "Transition Lumineuse",
        description: "Shader de transition avec effets lumineux",
        userId: demoUser.id,
        status: "draft",
        type: "shader",
        jsCode: `// Shader de transition lumineuse
const vertexShader = \`
  attribute vec4 position;
  void main() {
    gl_Position = position;
  }
\`;`,
        cssCode: `.light-transition {
  background: linear-gradient(45deg, cyan, magenta);
  filter: blur(2px) brightness(1.5);
}`,
        htmlCode: `<div class="light-transition"></div>`,
        metadata: {
          performance: { fps: 60, complexity: "Élevée", compatibility: "WebGL 2.0+" },
          tags: ["shader", "transition", "lighting"]
        },
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        id: "project-3",
        name: "Effet Pluie Numérique",
        description: "Simulation de pluie avec particules numériques",
        userId: demoUser.id,
        status: "published",
        type: "animation",
        jsCode: `// Pluie numérique matricielle
class DigitalRain {
  constructor() {
    this.drops = [];
    this.characters = '01アイウエオカキクケコサシスセソ';
  }
}`,
        metadata: {
          performance: { fps: 30, complexity: "Faible", compatibility: "Canvas 2D" },
          tags: ["animation", "matrix", "rain"]
        },
        cssCode: `.matrix { color: #00ff00; }`,
        htmlCode: `<div class="matrix"></div>`,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      }
    ];

    sampleProjects.forEach(project => {
      this.projects.set(project.id, project);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  // Project methods
  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async getProjectsByUser(userId: string): Promise<Project[]> {
    return Array.from(this.projects.values())
      .filter(project => project.userId === userId)
      .sort((a, b) => b.updatedAt!.getTime() - a.updatedAt!.getTime());
  }

  async createProject(projectData: InsertProject & { userId: string }): Promise<Project> {
    const id = randomUUID();
    const now = new Date();
    const project: Project = {
      ...projectData,
      id,
      status: "draft",
      createdAt: now,
      updatedAt: now,
      metadata: projectData.metadata || null,
    };
    this.projects.set(id, project);
    return project;
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;

    const updatedProject: Project = {
      ...project,
      ...updates,
      updatedAt: new Date(),
    };
    this.projects.set(id, updatedProject);
    return updatedProject;
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projects.delete(id);
  }

  // Documentation methods
  async getDocumentation(id: string): Promise<Documentation | undefined> {
    return this.documentation.get(id);
  }

  async getDocumentationByProject(projectId: string): Promise<Documentation[]> {
    return Array.from(this.documentation.values())
      .filter(doc => doc.projectId === projectId);
  }

  async createDocumentation(docData: InsertDocumentation): Promise<Documentation> {
    const id = randomUUID();
    const doc: Documentation = {
      ...docData,
      id,
      downloadCount: 0,
      createdAt: new Date(),
      aiAnalysis: docData.aiAnalysis || null,
    };
    this.documentation.set(id, doc);
    return doc;
  }

  async updateDocumentationDownloadCount(id: string): Promise<void> {
    const doc = this.documentation.get(id);
    if (doc) {
      doc.downloadCount = (doc.downloadCount || 0) + 1;
      this.documentation.set(id, doc);
    }
  }

  // Analytics methods
  async createAnalyticsEvent(eventData: Omit<Analytics, 'id' | 'createdAt'>): Promise<Analytics> {
    const id = randomUUID();
    const event: Analytics = {
      ...eventData,
      id,
      createdAt: new Date(),
    };
    this.analytics.set(id, event);
    return event;
  }

  async getAnalyticsByProject(projectId: string): Promise<Analytics[]> {
    return Array.from(this.analytics.values())
      .filter(event => event.projectId === projectId);
  }

  async getAnalyticsByUser(userId: string): Promise<Analytics[]> {
    const userProjects = await this.getProjectsByUser(userId);
    const projectIds = userProjects.map(p => p.id);
    return Array.from(this.analytics.values())
      .filter(event => event.projectId && projectIds.includes(event.projectId));
  }
}

export const storage = new MemStorage();
