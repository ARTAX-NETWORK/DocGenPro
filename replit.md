# DocGenPro 2.0 - AI-Powered Documentation Generator

## Overview

DocGenPro 2.0 is a full-stack TypeScript application that automatically generates professional documentation for JavaScript/CSS visual effects. The system combines AI analysis with real-time code editing to create comprehensive documentation for particle systems, shaders, animations, and transitions.

The application features a React frontend with shadcn/ui components, an Express.js backend implementing the DAAR (Déconstruire-Améliorer-Amplifier-Reconstruire) methodology, and uses Drizzle ORM with PostgreSQL for data persistence. The system provides real-time code editing, AI-powered analysis, visual effect previews, and multi-format documentation generation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom dark theme and cyberpunk aesthetic
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Code Editor**: Custom Monaco-based editor with syntax highlighting
- **Real-time Preview**: Canvas-based effect rendering with play/pause controls

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Architecture Pattern**: Service-oriented architecture with dedicated services:
  - DaarEngine: Core orchestrator implementing the 6-pillar methodology
  - AiAnalyzer: Pattern recognition and code analysis
  - DocumentationGenerator: Multi-format documentation creation
  - CodeParser: Code structure analysis and complexity metrics
- **API Design**: RESTful endpoints with standardized error handling
- **Middleware**: Request logging, JSON parsing, and error handling

### Data Storage Architecture
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless deployment
- **Schema Design**: 
  - Users: Authentication and profile management
  - Projects: Code storage with metadata and versioning
  - Documentation: Generated content with AI analysis results
  - Analytics: Usage tracking and performance metrics
- **Development Storage**: In-memory storage implementation for rapid development

### Authentication & Session Management
- **Session Storage**: PostgreSQL-based sessions with connect-pg-simple
- **Security**: Password-based authentication with demo user support
- **Authorization**: User-scoped resource access controls

### AI Analysis System
- **Pattern Recognition**: Built-in algorithms for detecting visual effect patterns
- **Complexity Analysis**: Cyclomatic complexity and maintainability scoring
- **Performance Metrics**: FPS estimation and compatibility assessment
- **Optimization Suggestions**: Automated code improvement recommendations

### Documentation Generation
- **Multi-format Support**: HTML, PDF, and Markdown output formats
- **Template System**: Dynamic content generation with embedded analytics
- **Download Tracking**: Usage metrics for generated documentation
- **AI Integration**: Embedded analysis results and optimization suggestions

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database connectivity for Neon platform
- **drizzle-orm**: Type-safe ORM for database operations with PostgreSQL dialect
- **drizzle-kit**: Database migration and schema management tools
- **express**: Web application framework for REST API
- **vite**: Fast development server and build tool with HMR support

### UI and Styling Dependencies
- **@radix-ui/***: Comprehensive collection of unstyled UI primitives
- **tailwindcss**: Utility-first CSS framework with custom theme configuration
- **class-variance-authority**: Type-safe utility for managing component variants
- **clsx**: Conditional className utility for dynamic styling

### Development and Tooling Dependencies
- **typescript**: Static type checking with strict configuration
- **tsx**: TypeScript execution engine for Node.js development
- **esbuild**: Fast JavaScript bundler for production builds
- **@tanstack/react-query**: Server state management with caching and synchronization

### Specialized Libraries
- **cmdk**: Command menu implementation for enhanced user experience
- **date-fns**: Date manipulation and formatting utilities
- **embla-carousel-react**: Touch-friendly carousel component
- **wouter**: Minimalist routing library for React applications
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Replit Platform Integration
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Code exploration and navigation tools