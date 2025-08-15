# Focus Hub - Productivity PWA

## Overview

Focus Hub is a comprehensive productivity Progressive Web App (PWA) that combines focus timer functionality, ambient sound management, task tracking, and note-taking capabilities. The application is designed as a full-stack web application with a React-based frontend and Express.js backend, built to help users maintain focus and enhance productivity through various tools and features.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built using React 18 with TypeScript, leveraging modern React patterns and hooks for state management. The frontend uses Vite as the build tool and development server, providing fast hot module replacement and optimized builds. The UI is constructed using shadcn/ui components built on top of Radix UI primitives, styled with Tailwind CSS for a consistent and responsive design system.

Key architectural decisions:
- **Component Structure**: Follows a modular component architecture with separate components for each major feature (FocusTimer, AmbientSounds, TaskList, NotesSection)
- **State Management**: Uses React's built-in state management with custom hooks for complex logic, avoiding external state management libraries to keep the bundle size minimal
- **Styling**: Implements a design system using Tailwind CSS with CSS custom properties for theming, supporting both light and dark modes
- **PWA Capabilities**: Includes service worker implementation for offline functionality and app-like experience

### Backend Architecture
The server-side is built with Express.js using TypeScript and follows a clean architecture pattern. The application uses an in-memory storage implementation with interfaces designed to be easily swapped with database implementations later.

Key architectural decisions:
- **Modular Route Structure**: Separates route registration from server setup for maintainability
- **Storage Abstraction**: Implements an IStorage interface that can be extended with database operations
- **Development/Production Separation**: Uses Vite middleware in development and serves static files in production
- **Error Handling**: Centralized error handling middleware for consistent API responses

### Data Storage Solutions
Currently implements in-memory storage through the MemStorage class, which provides basic CRUD operations for user management. The storage layer is abstracted through interfaces, allowing for easy migration to persistent databases like PostgreSQL (Drizzle ORM is already configured for future database integration).

Database schema preparation:
- **Drizzle Configuration**: Already configured for PostgreSQL with Neon Database
- **Schema Definition**: Includes Zod schemas for data validation and type safety
- **Migration Ready**: Database migration setup is in place for when persistent storage is needed

### Authentication and Authorization
The current implementation includes basic user management structures but does not implement full authentication. The architecture is prepared for session-based authentication with connect-pg-simple for PostgreSQL session storage.

### External Dependencies
- **Neon Database**: Configured for PostgreSQL hosting (serverless PostgreSQL)
- **Web Audio API**: Used for ambient sound generation and playback
- **Browser APIs**: Leverages localStorage for client-side persistence, clipboard API for copy functionality, and service worker APIs for PWA features
- **Font Integration**: Uses Google Fonts (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter) for typography
- **UI Libraries**: Radix UI for accessible component primitives, Lucide React for icons, and various specialized libraries for enhanced functionality (date-fns, react-hook-form, etc.)

The application prioritizes user experience with features like auto-save functionality, responsive design, keyboard shortcuts, and offline capabilities while maintaining a clean and intuitive interface.

## Recent Changes

### Deployment Configuration Fix (August 15, 2025)
- **Issue**: Static deployment was failing because Vite builds files to `dist/public/` but deployment expects them in `dist/`
- **Solution**: Created `build-for-deployment.sh` script that runs the standard build process and then moves files from `dist/public/` to `dist/` for proper deployment compatibility
- **Usage**: Run `./build-for-deployment.sh` instead of `npm run build` for deployment builds
- **Files affected**: New script created to handle file relocation without modifying protected Vite configuration files