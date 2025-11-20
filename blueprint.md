# Project Blueprint

## Overview

This document outlines the structure, features, and development plan for the Supabase-backed React application.

## Implemented Features

*   Initial project setup with Vite and React.
*   Governance model defined in `Governance.md`.
    *   Added a rule to run `npm run sync-types` at the start of every operation.
*   Supabase integration:
    *   Installed Supabase client (`@supabase/supabase-js`).
    *   Created Supabase directory structure (`supabase/`).
    *   Created Supabase client in `src/supabaseClient.ts`.
    *   Configured environment variables for Supabase and Gemini.
    *   Created `.gitignore` to protect environment variables.
    *   Connected to Supabase CLI and linked project.
*   Database Type Generation:
    *   Generated TypeScript types for the `dbce_sales` schema and saved them to `supabase/types/database.types.ts`.
    *   Updated `src/supabaseClient.ts` to utilize these types, providing full type-safety and autocompletion for database interactions.
    *   Added a `sync-types` script to `package.json` to easily regenerate types when the database schema changes.

## Current Plan

Ready for the next instructions.
