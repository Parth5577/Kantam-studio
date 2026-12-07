import type { ComponentType } from "react";

/**
 * Home page section registry.
 *
 * The Home page renders these components in order between the global Header
 * and Footer. It is intentionally empty for now (Header + Footer only).
 *
 * To add a section later, import it and append it to the array, e.g.:
 *
 *   import { ServicesGrid } from "@/components/sections/ServicesGrid";
 *   import { StatsGrid } from "@/components/sections/StatsGrid";
 *
 *   export const homeSections: HomeSection[] = [
 *     { id: "hero", Component: HomeHero },          // new: src/components/home/HomeHero.tsx
 *     { id: "services", Component: ServicesGrid },  // already built (used on About)
 *     { id: "stats", Component: StatsGrid },        // already built (used on About)
 *     { id: "work", Component: SelectedWork },      // new: src/components/home/SelectedWork.tsx
 *   ];
 */
export type HomeSection = {
  id: string;
  Component: ComponentType;
};

export const homeSections: HomeSection[] = [];
