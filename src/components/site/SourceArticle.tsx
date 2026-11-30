import { Link } from "@tanstack/react-router";
import type { Segment, SourceBlock, SourcePage } from "@/lib/source-content";
import { displayDate } from "@/lib/source-content";
import { CONTENT, previewHref } from "@/lib/site-data";
import { Shell, Crumbs } from "./Bits";

function Inline({ parts }: { parts: Segment[] }) {
  return <>{parts.map((s, i) => {
    const href = s.href ? previewHref(s.href) : null;
    if (!href) return <span key={i}>{s.text}</span>;
    return href.startsWith("/") && !href.startsWith("//") ? <Link key={i} to={href.split("#")[0] ?? "/"} {...(href.includes("#") ? { hash: href.split("#")[1] ?? "" } : {})}>{s.text}</Link> : <a key={i} href={href} rel="noopener noreferrer">{s.text}</a>;
  })}</>;
}
function Block({ block }: { block: SourceBlock }) {
  if (block.type === "table") return <div className="source-table" tabIndex={0} role="region" aria-label="Tabel"><table><tbody>{block.rows?.map((row, i) => <tr key={i}>{row.map((cell, j) => i === 0 ? <th key={j} scope="col"><Inline parts={cell} /></th> : <td key={j}><Inline parts={cell} /></td>)}</tr>)}</tbody></table></div>;
  if (block.type === "faq") return <details className="source-faq"><summary>{block.question}</summary>{block.parts?.map((p, i) => <p key={i}><Inline parts={p} /></p>)}</details>;
  if (block.type === "ul" || block.type === "ol") { const Tag = block.type; return <Tag>{block.parts?.map((p, i) => <li key={i}><Inline parts={p} /></li>)}</Tag>; }
  if (block.type === "h3") return <h3><Inline parts={block.segments ?? []} /></h3>;
  if (block.type === "h4") return <h4><Inline parts={block.segments ?? []} /></h4>;
  return <p><Inline parts={block.segments ?? []} /></p>;
}
export function SourceSections({ page, skipIntro = false }: { page: SourcePage; skipIntro?: boolean }) {
  const sections = page.sections.filter(s => !skipIntro || s.heading);
  return <div className={`${page.kind === "info" ? "mx-auto max-w-3xl" : "source-layout mx-auto max-w-6xl"} px-4 py-8`}>
    {page.kind !== "info" && <aside className="min-w-0">
      <nav aria-label="Cuprins" className="source-toc"><h2 className="font-display text-lg font-bold">Cuprins</h2><ol className="mt-4 space-y-2">{sections.filter(s => s.heading).map(s => <li key={s.id}><a href={`#${s.id}`} className="block py-1 text-sm text-muted-foreground hover:text-primary">{s.heading}</a></li>)}</ol></nav>
    </aside>}
    <div className="source-prose min-w-0">{sections.map(s => <section id={s.id} key={s.id} className="scroll-mt-28">{s.heading && <h2>{s.heading}</h2>}{s.blocks.map((b, i) => <Block key={i} block={b} />)}{s.blocks.length === 0 && page.kind === "calculator" && <p className="text-sm text-muted-foreground">Previzualizare — această secțiune este completată de calculatorul din WordPress.</p>}</section>)}
    </div>
  </div>;
}
export function RelatedReading({ page }: { page: SourcePage }) {
  const related = CONTENT.filter(c => c.kind === "guide" && c.id !== page.id && (page.categories.length === 0 || c.categories.some(cat => page.categories.includes(cat)))).slice(0,4);
  return <section className="mx-auto max-w-6xl border-t border-border px-4 py-10"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-bold">Articole conexe</h2><Link to="/blog" className="text-primary hover:underline">Toate ghidurile →</Link></div><ul className="mt-6 grid gap-5 md:grid-cols-2">{related.map(c => <li key={c.id}><Link to={c.path} className="block h-full rounded-lg border border-border bg-card p-5 hover:border-primary"><span className="text-sm text-primary">{c.categories.join(" · ")}</span><h3 className="mt-1 text-lg font-bold">{c.title}</h3></Link></li>)}</ul></section>;
}
export function SourcePageView({ page }: { page: SourcePage }) {
  return <Shell><div className="mx-auto max-w-6xl px-4 pt-6"><Crumbs items={[...(page.kind === "guide" ? [{ label: "Blog", to: "/blog" }] : []), { label: page.title }]} /></div>
    <header className="mx-auto max-w-6xl px-4 pb-6 pt-6"><div className="max-w-3xl">{page.status === "draft" && <p className="mb-3 text-sm font-semibold text-warning">Ciornă WordPress · previzualizare</p>}<h1 className="text-3xl font-extrabold leading-tight md:text-4xl">{page.h1}</h1><p className="mt-4 text-sm text-muted-foreground">Autor: {page.author} · Publicat: <time dateTime={page.date}>{displayDate(page.date)}</time> · Actualizat: <time dateTime={page.modified}>{displayDate(page.modified)}</time></p></div></header>
    <SourceSections page={page} />{page.kind === "guide" && <RelatedReading page={page} />}
  </Shell>;
}
