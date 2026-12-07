import { homeSections } from "@/components/home/sections";

/**
 * Home ("/") — currently renders only the global Header and Footer (from the
 * root layout). Sections plug in via `src/components/home/sections.tsx`.
 */
export default function HomePage() {
  return (
    <>
      {homeSections.map(({ id, Component }) => (
        <Component key={id} />
      ))}
    </>
  );
}
