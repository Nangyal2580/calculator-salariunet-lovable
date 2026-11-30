import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CALCULATORS } from "@/lib/site-data";
export function ToolGrid() {
 return <section className="mx-auto max-w-6xl px-4 py-12"><div className="flex items-end justify-between gap-4"><h2 className="text-2xl font-bold md:text-3xl">Toate calculatoarele</h2><span className="shrink-0 text-sm text-muted-foreground">14 instrumente</span></div><ul className="mt-6 grid gap-4 sm:grid-cols-2">{CALCULATORS.map(c => <li key={c.id}><Link to={c.to} className="group flex h-full items-start justify-between gap-3 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary hover:bg-primary-soft"><div className="min-w-0"><span className="text-xs font-semibold text-primary">{c.group}</span><h3 className="mt-1 text-lg font-bold">{c.name}</h3><p className="mt-2 text-sm text-muted-foreground">{c.title}</p>{!c.live && <span className="mt-3 inline-block rounded bg-accent-soft px-2 py-1 text-xs font-semibold text-warning">În curând · previzualizare</span>}</div><ArrowUpRight className="mt-1 size-5 shrink-0 text-primary" aria-hidden /></Link></li>)}</ul></section>;
}
