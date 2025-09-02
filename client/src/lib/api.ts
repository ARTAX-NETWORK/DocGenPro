import { apiRequest } from "./queryClient";

export const api = {
  // Projects
  getProjects: () => apiRequest("GET", "/api/projects"),
  getProject: (id: string) => apiRequest("GET", `/api/projects/${id}`),
  createProject: (data: any) => apiRequest("POST", "/api/projects", data),
  updateProject: (id: string, data: any) => apiRequest("PUT", `/api/projects/${id}`, data),
  deleteProject: (id: string) => apiRequest("DELETE", `/api/projects/${id}`),
  
  // AI Analysis
  analyzeProject: (id: string) => apiRequest("POST", `/api/projects/${id}/analyze`),
  
  // Documentation
  generateDocumentation: (id: string, format: string = "html") => 
    apiRequest("POST", `/api/projects/${id}/documentation`, { format }),
  getDocumentation: (id: string) => apiRequest("GET", `/api/documentation/${id}`),
  downloadDocumentation: (id: string) => apiRequest("GET", `/api/documentation/${id}/download`),
  
  // Analytics
  getDashboardAnalytics: () => apiRequest("GET", "/api/analytics/dashboard"),
  
  // Health
  getSystemHealth: () => apiRequest("GET", "/api/health"),
};
