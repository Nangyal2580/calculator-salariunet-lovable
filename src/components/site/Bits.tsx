import { Link } from "@tanstack/react-router";
import { ShieldCheck, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { TRUST } from "@/lib/site-data";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <a href="#continut" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-card focus:p-3">
        Sari la conținut
      </a>
      <SiteHeader />
      <main id="continut">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function TrustNote() {
  return (
    <p className="inline-flex items-center gap-2 rounded-full bg-success-soft px-3 py-1.5 text-sm font-medium text-success">
      <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden /> {TRUST}
    </p>
  );
}

export function Crumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1">
        <li><Link to="/" className="hover:text-primary hover:underline">Acasă</Link></li>
        {items.map((i) => (
          <li key={i.label} className="flex items-center gap-1">
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            {i.to ? <Link to={i.to} className="hover:text-primary hover:underline">{i.label}</Link> : <span aria-current="page" className="text-foreground">{i.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PreviewTag() {
  return (
    <span className="rounded bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-foreground">
      Previzualizare design — exemplu fix, nu calculează
    </span>
  );
}

export function Notice({ tone = "warn", title, children }: { tone?: "warn" | "info"; title: string; children: ReactNode }) {
  const cls = tone === "warn" ? "border-accent bg-warning-soft" : "border-primary bg-primary-soft";
  return (
    <div role="note" className={`rounded-lg border-l-4 p-4 text-sm leading-relaxed ${cls}`}>
      <p className="font-semibold">{title}</p>
      <div className="mt-1 text-secondary-foreground">{children}</div>
    </div>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      {hint && <span className="mt-0.5 block text-xs text-muted-foreground">{hint}</span>}
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}

export const inputCls =
  "h-12 w-full rounded-lg border border-input bg-card px-3.5 text-base num outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15";
