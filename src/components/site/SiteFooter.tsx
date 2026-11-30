import { Link } from "@tanstack/react-router";
import { CALCULATORS, FOOTER_LINKS, GUIDE_LINKS } from "@/lib/site-data";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 bg-primary-deep text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-bold">Calculator Salariu Net</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed opacity-80">
            Calculatoare gratuite pentru salariu, TVA și drepturi de angajat în România. Rezultatele sunt orientative; verifică
            situațiile importante cu un contabil.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Calculatoare</p>
          <ul className="mt-4 space-y-2 text-sm">
            {CALCULATORS.filter((c) => c.live).map((c) => (
              <li key={c.name}>
                <Link to={c.to} activeOptions={{ exact: true }} className="opacity-85 hover:opacity-100 hover:underline data-[status=active]:underline data-[status=active]:decoration-accent data-[status=active]:decoration-2 data-[status=active]:underline-offset-4">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Informații</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[...GUIDE_LINKS, ...FOOTER_LINKS].map((l) => (
              <li key={l.label}>
                <Link to={l.to} activeOptions={{ exact: true }} className="opacity-85 hover:opacity-100 hover:underline data-[status=active]:underline data-[status=active]:decoration-accent data-[status=active]:decoration-2 data-[status=active]:underline-offset-4">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs opacity-70">© {year} Calculator Salariu Net</p>
      </div>
    </footer>
  );
}
