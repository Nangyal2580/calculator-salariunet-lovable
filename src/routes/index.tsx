import { createFileRoute, Link } from "@tanstack/react-router";
import { Copy, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StaticFields } from "@/components/site/CalculatorPreview";
import { SourceSections } from "@/components/site/SourceArticle";
import { ToolGrid } from "@/components/site/ToolGrid";
import { sourceHead } from "@/lib/source-content";
import page from "@/content-v2/pages/calculator-salariu-net.json";
import { Shell, TrustNote, PreviewTag } from "@/components/site/Bits";
import { POSTS } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => sourceHead(page),
  component: Home,
});

// Example figures taken from the live calculator (5.000 lei brut, iulie-decembrie 2026).
const R = { gross: 5000, net: 2981, cas: 1250, cass: 500, tax: 269, cam: 113, cost: 5113, state: 2132 };
const fmt = (n: number) => n.toLocaleString("ro-RO");

function Home() {
  return (
    <Shell>
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-10 md:pt-14">
          <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.1] md:text-5xl">
            Calculator salariu net 2026 — <span className="text-primary">brut în net</span> și cost angajator
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {page.excerpt}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <TrustNote />
            <span className="text-sm text-muted-foreground">Salariu minim 4.325 lei · 1 EUR = 5,3485 lei (BNR, 17 nov 2026)</span>
          </div>
        </div>
      </section>

      <section id="calculator" className="mx-auto -mt-px max-w-6xl px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-card md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-bold">Datele salariului</h2><PreviewTag /></div>
              <p className="mt-3 text-sm text-muted-foreground">Exemplu fix: 5.000 lei brut, iulie–decembrie 2026. Câmpurile nu modifică rezultatul în previzualizare.</p>
              <StaticFields fields={page.fields.map(f => f.label.startsWith("Salariu net") ? { ...f, value: "2981" } : f)} />
              <Button disabled className="mt-6 h-12">Calculează · doar în WordPress</Button>
            </div>

          <aside id="rezultat" aria-label="Rezultat" className="scroll-mt-20 lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-2xl bg-result p-6 text-primary-foreground shadow-result md:p-7">
              <p className="text-sm font-medium opacity-80">Primești în mână</p>
              <p className="mt-1 font-display text-5xl font-extrabold num md:text-6xl">{fmt(R.net)} <span className="text-2xl font-bold opacity-80">lei</span></p>
              <p className="mt-2 text-sm opacity-80 num">59,6% din brut · ≈ 557 EUR · 35.772 lei / an</p>
              <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-primary-foreground/15" aria-hidden>
                {[["bg-bar-net", R.net], ["bg-bar-cas", R.cas], ["bg-bar-cass", R.cass], ["bg-bar-tax", R.tax]].map(([c, v]) => (
                  <span key={c as string} className={c as string} style={{ width: `${((v as number) / R.gross) * 100}%` }} />
                ))}
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-border bg-card p-5 shadow-card">
              <dl className="divide-y divide-border text-[0.95rem]">
                {[
                  ["bg-bar-net", "Net", R.net, false],
                  ["bg-bar-cas", "CAS 25%", R.cas, true],
                  ["bg-bar-cass", "CASS 10%", R.cass, true],
                  ["bg-bar-tax", "Impozit pe venit 10%", R.tax, true],
                ].map(([c, l, v, neg]) => (
                  <div key={l as string} className="flex items-center justify-between py-2.5">
                    <dt className="flex items-center gap-2.5"><span className={`h-3 w-3 rounded-sm ${c}`} aria-hidden />{l}</dt>
                    <dd className="font-semibold num">{neg ? "−" : ""}{fmt(v as number)} lei</dd>
                  </div>
                ))}
                <div className="flex justify-between py-2.5 text-muted-foreground"><dt>CAM angajator 2,25%</dt><dd className="num">{fmt(R.cam)} lei</dd></div>
                <div className="flex justify-between py-2.5"><dt>Total taxe la stat</dt><dd className="font-semibold num">{fmt(R.state)} lei</dd></div>
                <div className="flex justify-between pt-3 text-lg"><dt className="font-bold">Cost total angajator</dt><dd className="font-bold num">{fmt(R.cost)} lei</dd></div>
              </dl>
              <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
                {[[Copy, "Copiază"], [Share2, "Distribuie"], [Download, "Fluturaș"]].map(([I, l]) => {
                  const Icon = I as typeof Copy;
                  return <Button disabled key={l as string} type="button" className="flex items-center justify-center gap-1.5 rounded-lg border border-border py-2 hover:bg-secondary"><Icon className="h-4 w-4" />{l as string}</Button>;
                })}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Read-only mockup: no fixed overlay obscuring source content on short screens. */}
      <a href="#rezultat" className="mx-4 flex items-center justify-between rounded-xl bg-result px-4 py-3 text-primary-foreground shadow-result lg:hidden">
        <span className="text-sm opacity-85">Primești în mână</span>
        <span className="font-display text-xl font-extrabold num">{fmt(R.net)} lei ↓</span>
      </a>

      <ToolGrid />

      <section className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="text-2xl font-bold md:text-3xl">Ghiduri utile</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {POSTS.filter(p => p.status === "publish").map((p) => (
            <Link key={p.title} to={p.to} className="group rounded-2xl border border-border bg-card p-6 transition hover:border-primary hover:shadow-card">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.cats.join(" · ")}</span>
              <h3 className="mt-2 text-xl font-bold group-hover:text-primary">{p.title}</h3>
              <p className="mt-2 text-muted-foreground">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
      <SourceSections page={page} skipIntro />
    </Shell>
  );
}
