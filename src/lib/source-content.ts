export type Segment = { text: string; href?: string };
export type SourceBlock = { type: string; segments?: Segment[]; rows?: Segment[][][]; parts?: Segment[][]; question?: string };
export type SourceSummary = { id: number; kind: string; status: string; slug: string; path: string; title: string; h1: string; seoTitle: string; seoDescription: string; categories: string[]; date: string; modified: string; author: string; excerpt: string };
export type SourceField = { label: string; hint: string; value: string; type: string; options: string[] };
export type SourcePage = SourceSummary & { fields: SourceField[]; sections: { heading: string; id: string; blocks: SourceBlock[] }[] };
export function sourceHead(page: SourceSummary) {
  return { meta: [
    { title: page.seoTitle }, { name: "description", content: page.seoDescription },
    { property: "og:title", content: page.seoTitle }, { property: "og:description", content: page.seoDescription },
    { property: "og:type", content: page.kind === "guide" ? "article" : "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] };
}
export const displayDate = (value: string) => { const [y, m, d] = value.split("-"); return `${d}.${m}.${y}`; };
