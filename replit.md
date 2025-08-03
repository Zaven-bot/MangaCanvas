# Overview

MangaCanvas is an interactive manga storytelling web application that combines modern web technologies to create an immersive reading experience. The application features a story panel with scrapbook-style gallery layouts, interactive navigation, theme switching, and audio controls. Built as a full-stack application with a React frontend and Express backend, it includes user authentication capabilities and is designed to showcase manga artwork in an engaging, book-like interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built using React with TypeScript and leverages several key architectural patterns:

- **Component-Based Architecture**: Uses a modular component structure with reusable UI components from shadcn/ui
- **Context Providers**: Implements React Context for global state management (theme, audio, navigation)
- **Custom Hooks**: Abstracts business logic into reusable hooks for story navigation, mobile detection, and UI interactions
- **Client-Side Routing**: Uses wouter for lightweight routing between pages (home, blog, socials, contact)
- **Responsive Design**: Built with Tailwind CSS and responsive breakpoints for mobile and desktop experiences

## Backend Architecture
The server-side follows a simple Express.js pattern:

- **Modular Route Structure**: Routes are organized in a separate file with clear separation of concerns
- **Storage Abstraction**: Implements an interface-based storage pattern with both memory and database implementations
- **Middleware Integration**: Uses Express middleware for JSON parsing, logging, and error handling
- **Development Integration**: Integrates with Vite for development hot-reloading and asset serving

## Data Storage
The application supports flexible data persistence:

- **Database Schema**: Defines user tables using Drizzle ORM with PostgreSQL support
- **Schema Validation**: Uses Zod for runtime type validation and schema enforcement
- **Migration Support**: Includes Drizzle migration system for database schema changes
- **Memory Fallback**: Provides in-memory storage implementation for development/testing

## Component System
The UI architecture is built around a comprehensive design system:

- **shadcn/ui Integration**: Leverages a complete set of accessible, customizable UI components
- **Theme System**: Implements CSS custom properties for light/dark theme switching
- **Animation Support**: Includes Tailwind animations and transitions for smooth interactions
- **Accessibility**: Components follow ARIA standards and keyboard navigation patterns

## State Management
The application uses multiple state management approaches:

- **React Context**: Global state for theme preferences, audio settings, and user session
- **TanStack Query**: Server state management for API calls and data fetching
- **Local Storage**: Persistent storage for user preferences (theme, audio mute state)
- **Form State**: React Hook Form for form validation and submission handling

# External Dependencies

## Core Frontend Dependencies
- **React 18**: Component framework with hooks and concurrent features
- **TypeScript**: Type safety and enhanced developer experience
- **Vite**: Fast build tool and development server with HMR support
- **Tailwind CSS**: Utility-first CSS framework for responsive design

## UI Component Library
- **Radix UI**: Accessible, unstyled UI primitives for complex components
- **shadcn/ui**: Pre-built component system built on Radix UI
- **Lucide React**: Icon library with consistent styling

## Backend Framework
- **Express.js**: Web application framework with middleware support
- **Node.js**: JavaScript runtime for server-side execution

## Database & ORM
- **Drizzle ORM**: Type-safe ORM with SQL-like query builder
- **Neon Database**: Serverless PostgreSQL database platform
- **PostgreSQL**: Relational database for persistent data storage

## Development Tools
- **Replit Integration**: Platform-specific plugins for development environment
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS compilation

## Routing & Navigation
- **wouter**: Lightweight client-side routing library
- **React Router**: Navigation state management and URL synchronization

## Data Fetching & Validation
- **TanStack Query**: Server state management and caching
- **Zod**: Schema validation and type inference
- **React Hook Form**: Form state management and validation

## Audio & Media
- **Web Audio API**: Browser-native audio processing for sound effects
- **HTML5 Media**: Native media controls and playback management