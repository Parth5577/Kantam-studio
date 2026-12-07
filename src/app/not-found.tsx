import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: "center", display: "grid", justifyItems: "center", gap: "1.25rem" }}>
        <span className="eyebrow">Error 404</span>
        <h1 style={{ fontSize: "var(--fs-3xl)" }}>
          This page took a <span className="highlight">creative detour.</span>
        </h1>
        <p style={{ color: "var(--text-muted)", maxWidth: "46ch" }}>
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link href="/" className="btn btn--dark">
          Back to Home <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
