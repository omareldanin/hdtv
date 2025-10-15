# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
HDTCON is a multilingual online learning platform built with Next.js 14, featuring Arabic and English localization. It uses GraphQL for API communication with a Directus headless CMS backend, PostgreSQL database with Drizzle ORM, and Tailwind CSS for styling.

## Architecture

### Frontend Architecture
- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom colors and responsive design
- **Internationalization**: next-intl for Arabic/English support with RTL/LTR layouts
- **Components**: Modular component structure in `src/components/`
- **State Management**: React hooks and context via next-intl

### Backend Integration
- **GraphQL**: Auto-generated client using GenQL for type-safe API calls
- **Database**: PostgreSQL with Drizzle ORM for schema management
- **CMS**: Directus headless CMS for content management
- **Authentication**: Planned but not yet implemented

### Key Technologies
- TypeScript for type safety
- Drizzle ORM for database operations
- GenQL for GraphQL client generation
- Font Awesome for icons
- PostgreSQL for data storage

## Common Development Commands

### Development
```bash
npm run dev                    # Start development server
npm run build                  # Build for production
npm run start                  # Start production server
npm run lint                   # Run ESLint
```

### GraphQL & Code Generation
```bash
npm run genql:gen             # Generate GraphQL client from schema
npm run prebuild              # Auto-runs genql:gen before build
```

### Database Management
```bash
npm run db:generate           # Generate Drizzle migrations
npm run db:migrate            # Run database migrations
npm run db:push               # Push schema changes to database
npm run db:studio             # Open Drizzle Studio
```

## Project Structure

### Core Directories
- `src/app/[locale]/` - Localized pages with dynamic routing
- `src/components/` - Reusable UI components
- `src/lib/` - Utility functions and configurations
- `src/generated/genql/` - Auto-generated GraphQL client
- `src/i18n/` - Internationalization configuration
- `messages/` - Translation files (ar.json, en.json)
- `drizzle/` - Database migration files

### Key Files
- `src/middleware.ts` - Handles locale routing and internationalization
- `src/lib/db/schema.ts` - Database schema definitions
- `src/lib/graphql-client.ts` - GraphQL client configuration
- `drizzle.config.ts` - Database configuration
- `next.config.mjs` - Next.js configuration with internationalization

## Database Schema
The application uses a comprehensive schema with:
- **Directus CMS tables**: Complete content management system
- **Categories**: Course categorization system
- **Instructors**: Teacher profiles and information
- **Home Page**: Dynamic content management
- **Metrics**: Application analytics

## Localization Setup
- **Supported locales**: Arabic (ar), English (en)
- **Default locale**: Arabic
- **Routing**: Always prefix with locale (e.g., `/ar/courses`, `/en/courses`)
- **Layout direction**: Automatic RTL for Arabic, LTR for English
- **Translation keys**: Organized by feature areas (navigation, home, courses, instructors, footer)

## Important Notes

### GraphQL Integration
- The GraphQL endpoint requires authentication via Bearer token
- GenQL client is auto-generated from the schema before each build
- GraphQL schema is available at: `https://hdtcadmin.theportal.help/graphql`

### Environment Variables
- `DATABASE_URL` - Required for database connection
- GraphQL endpoint and authentication are currently hardcoded in package.json

### Image Handling
- Images are unoptimized for static export compatibility
- All images stored in `public/images/` directory
- Font Awesome icons loaded from CDN

### Development Guidelines
- Use TypeScript for all new code
- Follow existing component patterns for consistency
- Leverage the existing GraphQL client for API calls
- Maintain translation keys for both Arabic and English
- Use Tailwind classes following the existing design system
- Test in both Arabic and English locales