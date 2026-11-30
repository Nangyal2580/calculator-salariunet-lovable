import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { filterGuides, GUIDE_LINKS } from "@/lib/site-data";
import { displayDate } from "@/lib/source-content";
import { Button } from "@/components/ui/button";
import { Shell, Crumbs } from "./Bits";
export function GuideArchive({ category = "Toate" }: { category?: string }) {
 const [filter, setFilter] = useState(category);
 const cards = filterGuides(filter);
 return <Shell><div className="mx-auto max-w-6xl px-4 pt-6"><Crumbs items={[{label: category === "Toate" ? "Blog" : category}]} /></div><section className="mx-auto max-w-6xl px-4 py-8"><h1 className="text-3xl font-extrabold md:text-4xl">{category === "Toate" ? "Blog" : category}</h1><nav aria-label="Categorii" className="mt-5 flex flex-wrap gap-2">{["Toate","Salariu","TVA"].map(c => <Button key={c} variant={filter === c ? "default" : "outline"} aria-pressed={filter === c} onClick={() => setFilter(c)} className="h-11">{c}</Button>)}</nav><p className="mt-4 text-sm text-muted-foreground" role="status">{cards.length} ghiduri · ciornele sunt afișate numai în previzualizare</p><ul className="mt-6 grid gap-5 md:grid-cols-2">{cards.map(p => <li key={p.id}><Link to={p.to} className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 hover:border-primary"><span className="text-sm font-semibold text-primary">{p.cats.join(" · ")}</span><h2 className="mt-2 text-xl font-bold group-hover:text-primary">{p.title}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{p.excerpt}</p><div className="mt-auto flex flex-wrap items-center gap-2 pt-5 text-xs text-muted-foreground"><time dateTime={p.date}>{displayDate(p.date)}</time>{p.status === "draft" && <span className="rounded bg-accent-soft px-2 py-1 text-warning">Ciornă · previzualizare</span>}</div></Link></li>)}</ul><nav className="mt-8 flex flex-wrap gap-5" aria-label="Arhive">{GUIDE_LINKS.filter(l => l.to.startsWith("/categorie")).map(l => <Link key={l.to} to={l.to} className="text-primary hover:underline">Arhivă {l.label} →</Link>)}</nav></section></Shell>;
}
