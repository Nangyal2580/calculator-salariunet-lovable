import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X, Calculator, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CALCULATORS, searchContent } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
const mainLinks = [{ label: "Calculator Salariu Net", to: "/" }, { label: "Calculator TVA", to: "/calculator-tva" }, { label: "Verificare TVA", to: "/verificare-tva" }];
export function SiteHeader() {
 const [mobile, setMobile] = useState(false), [tools, setTools] = useState(false), [query, setQuery] = useState("");
 const root = useRef<HTMLElement>(null), toggle = useRef<HTMLButtonElement>(null);
 const pathname = useRouterState({select:s=>s.location.pathname});
 const results = searchContent(query);
 const close = () => { setTools(false); setMobile(false); setQuery(""); };
 useEffect(() => { setTools(false); setMobile(false); setQuery(""); }, [pathname]);
 useEffect(() => {
   const key = (e: KeyboardEvent) => { if(e.key === "Escape") { setTools(false); setMobile(false); setQuery(""); toggle.current?.focus(); } };
   const outside = (e: PointerEvent) => { if (e.target instanceof Node && !root.current?.contains(e.target)) { setTools(false); setQuery(""); } };
   document.addEventListener("keydown",key); document.addEventListener("pointerdown",outside);
   return () => { document.removeEventListener("keydown",key); document.removeEventListener("pointerdown",outside); };
 }, []);
 const links = (mobileView = false) => <>{mainLinks.map(l => <Link key={l.to} to={l.to} activeOptions={{exact:true}} onClick={close} className={`${mobileView ? "block border-b border-border py-3" : "whitespace-nowrap rounded px-2 py-3 text-sm"} font-semibold text-secondary-foreground hover:text-primary data-[status=active]:text-primary data-[status=active]:underline data-[status=active]:decoration-accent data-[status=active]:decoration-2 data-[status=active]:underline-offset-8`}>{l.label}</Link>)}</>;
 return <header ref={root} className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
  <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-3 px-4 py-3 lg:flex-nowrap lg:gap-2">
   <Link to="/" aria-label="Calculator Salariu Net — Acasă" onClick={close} className="mr-auto flex min-w-0 items-center gap-2 lg:mr-2"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><Calculator className="size-5" aria-hidden /></span><span className="font-display text-base font-bold leading-tight lg:hidden 2xl:block">Calculator<br/><span className="text-primary">Salariu Net</span></span></Link>
   <nav className="hidden shrink-0 items-center lg:flex" aria-label="Meniu principal">{links()}<Button ref={toggle} variant="ghost" aria-expanded={tools} aria-controls="lista-calculatoare" onClick={()=>{setTools(!tools);setQuery("");}} className="h-11 px-2 text-sm font-semibold">Toate calculatoarele<ChevronDown className={tools ? "rotate-180" : ""} aria-hidden /></Button></nav>
   <div className="order-last flex w-full items-center gap-2 rounded-lg border border-input bg-card px-3 lg:order-none lg:ml-auto lg:w-auto lg:min-w-28 lg:max-w-64 lg:flex-1"><Search className="size-4 shrink-0 text-muted-foreground" aria-hidden /><input aria-label="Caută calculatoare și ghiduri" type="search" value={query} onChange={e=>{setQuery(e.target.value);setTools(false);}} className="h-11 min-w-0 w-full bg-transparent text-base outline-none lg:text-sm" placeholder="Caută…" /></div>
   <div className="ml-auto shrink-0 text-center lg:ml-2" role="group" aria-label="GTranslate — previzualizare, fără traducere"><div className="flex justify-center text-xs font-semibold"><span className="rounded-l border border-primary bg-primary px-2 py-1 text-primary-foreground">RO</span><span className="rounded-r border border-border px-2 py-1 text-muted-foreground">EN</span></div><p className="mt-0.5 text-xs text-muted-foreground">GTranslate · preview</p></div>
   <Button variant="outline" size="icon" className="size-11 shrink-0 lg:hidden" aria-expanded={mobile} aria-controls="meniu-mobil" aria-label={mobile ? "Închide meniul" : "Deschide meniul"} onClick={()=>{setMobile(!mobile);setTools(false);}}>{mobile ? <X /> : <Menu />}</Button>
  </div>
  {mobile && <nav id="meniu-mobil" aria-label="Meniu mobil" className="max-h-[65dvh] overflow-y-auto border-t border-border px-4 pb-4 lg:hidden">{links(true)}<details className="py-3"><summary className="cursor-pointer py-1 font-semibold">Toate calculatoarele</summary><ul className="mt-3 grid gap-1">{CALCULATORS.filter(c=>!c.live).map(c=><li key={c.id}><Link to={c.to} onClick={close} className="flex items-center justify-between gap-3 rounded px-3 py-3 hover:bg-secondary"><span>{c.name}</span><span className="text-xs text-warning">În curând</span></Link></li>)}</ul></details></nav>}
  {tools && <nav id="lista-calculatoare" aria-label="Alte calculatoare" className="border-t border-border"><ul className="mx-auto grid max-h-[60dvh] max-w-6xl gap-1 overflow-y-auto px-4 py-4 sm:grid-cols-2 lg:grid-cols-3">{CALCULATORS.filter(c=>!c.live).map(c=><li key={c.id}><Link to={c.to} onClick={close} className="flex items-center justify-between gap-3 rounded-lg px-3 py-3 hover:bg-secondary data-[status=active]:text-primary"><span className="font-semibold">{c.name}</span><span className="text-xs text-warning">În curând</span></Link></li>)}</ul></nav>}
  {query.trim() && <section aria-label="Rezultatele căutării" className="border-t border-border"><div className="mx-auto max-h-[60dvh] max-w-6xl overflow-y-auto px-4 py-4"><p className="mb-2 text-sm text-muted-foreground" role="status">{results.length} rezultate</p><ul className="grid gap-1 sm:grid-cols-2">{results.map(c=><li key={c.id}><Link to={c.path} onClick={close} className="block rounded-lg px-3 py-3 hover:bg-secondary"><span className="block text-xs text-primary">{c.kind === "calculator" ? "Calculator" : "Ghid"}{c.status === "draft" ? " · ciornă" : ""}</span><span className="font-semibold">{c.title}</span></Link></li>)}</ul>{results.length===0 && <p>Niciun rezultat pentru „{query}”.</p>}</div></section>}
 </header>;
}
