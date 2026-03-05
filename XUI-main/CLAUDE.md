# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

V2FLUX is a React + TypeScript + Vite application using shadcn/ui components (New York style) with Tailwind CSS v4. It's a dashboard/admin template with authentication, routing, and theme customization.

## Build Commands

- **Development**: `npm run dev`
- **Build**: `npm run build` (Vite build)
- **Type Check**: `npm run typecheck` (TypeScript compiler check)
- **Lint**: `npm run lint`
- **Preview**: `npm run preview`

## Architecture

### Routing & Navigation

- Uses React Router v7 with lazy-loaded page components
- Route configuration: `src/config/routes.tsx`
- Routes use lazy imports from `src/app/[page]/page.tsx`
- Protected routes wrapped in `<ProtectedRoute>` component (checks `auth_token` in localStorage)
- Router component: `src/components/router/app-router.tsx`

### Layout System

- Base layout: `src/components/layouts/base-layout.tsx`
- Uses shadcn/ui sidebar system with configurable variant, collapsible behavior, and side
- Sidebar configuration managed by `SidebarConfigProvider` context (`src/contexts/sidebar-context.tsx`)
- Main sidebar: `src/components/app-sidebar.tsx`
- Header: `src/components/site-header.tsx`
- Footer: `src/components/site-footer.tsx`

### Configuration

- App configuration: `src/config/app-config.ts`
  - Centralized app title, logo paths, and API base URL configuration
  - Logo configuration for light/dark themes
  - Import with `import { appConfig } from '@/config/app-config'`

### State Management

- Theme: `ThemeProvider` from `src/components/theme-provider.tsx` (uses next-themes)
- Sidebar config: `SidebarConfigProvider` in `src/contexts/sidebar-context.tsx`
- Authentication: Token stored in localStorage as `auth_token`

### API Layer

- Base API client: `src/api/fetchInstance.ts`
  - Base URL: Configured via `appConfig.api.baseURL`
  - Provides `request<T>()` function with query params support
  - Automatic 403 handling: redirects to `/signin` and clears auth token
- Auth API: `src/api/auth.ts`
  - `login()`: POST `/v1/passport/auth/login` with form-urlencoded body
  - `fetchUserConfig()`: GET `/v1/user/comm/config` with Bearer token
- User API: `src/api/user.ts`

### Path Aliases

All import paths use `@/` prefix mapped to `src/`:
- `@/components` → `src/components`
- `@/lib` → `src/lib`
- `@/hooks` → `src/hooks`
- `@/api` → `src/api`
- `@/app` → `src/app`
- `@/config` → `src/config`
- `@/contexts` → `src/contexts`
- `@/utils` → `src/utils`

### UI Components

- Built with shadcn/ui (New York style, neutral base color)
- Component library: Radix UI primitives
- Icons: lucide-react
- Styling: Tailwind CSS v4 with CSS variables for theming
- Utility function: `cn()` in `src/lib/utils.ts` for className merging
- Helper functions:
  - `assetUrl()`: Handles public asset paths with BASE_URL
  - `getAppUrl()`: Handles internal navigation with VITE_BASENAME
  - `getLogoUrl()`: Gets appropriate logo URL based on theme

### TypeScript Configuration

- Strict mode enabled with:
  - `noUnusedLocals`
  - `noUnusedParameters`
  - `noFallthroughCasesInSwitch`
  - `noUncheckedSideEffectImports`
- Target: ES2022
- Module resolution: bundler mode
- JSX: react-jsx

### Environment Variables

- `VITE_BASENAME`: Base path for deployment (used in router basename and URL helpers)
- `BASE_URL`: Vite's built-in base URL for assets

## Key Patterns

- Pages live in `src/app/[page-name]/page.tsx` and are lazy-loaded
- All protected pages must be wrapped with `<ProtectedRoute>` in routes config
- Use `BaseLayout` for consistent page structure with sidebar/header/footer
- Use `appConfig` from `@/config/app-config` for app title, logo paths, and API base URL configuration
- Logo component automatically switches between light/dark mode based on theme
- Theme customization available via `ThemeCustomizer` component
- API calls return typed responses and automatically handle token storage/retrieval