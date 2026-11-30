// Inert presentation inventory from the owner's 26 November 2026 WXR export.
import inventory from "@/content-v2/inventory.json";
import type { SourceSummary } from "./source-content";
export const CONTENT: SourceSummary[] = inventory;
const names: Record<string, string> = {
  "calculator-salariu-net": "Calculator Salariu Net", "calculator-tva": "Calculator TVA", "verificare-tva": "Verificare TVA",
  "calculator-dividende": "Dividende", "calculator-concediu-odihna": "Concediu Odihnă", "calculator-ore-suplimentare": "Ore Suplimentare", "calculator-pfa": "PFA", "calculator-somaj-tehnic": "Șomaj Tehnic", "calculator-diurna": "Diurnă", "calculator-crestere-copil": "Creștere Copil", "calculator-pensie": "Pensie", "calculator-somaj": "Șomaj", "calculator-vechime": "Vechime", "calculator-drepturi-de-autor": "Drepturi de Autor",
};
export const CALCULATORS = CONTENT.filter(c => c.kind === "calculator").map(c => ({
  ...c, name: names[c.slug] ?? c.title, blurb: c.excerpt, live: c.status === "publish", to: c.path,
  group: ["calculator-tva", "verificare-tva"].includes(c.slug) ? "TVA" : ["calculator-pfa", "calculator-dividende", "calculator-drepturi-de-autor"].includes(c.slug) ? "Independent" : ["calculator-crestere-copil", "calculator-concediu-odihna", "calculator-pensie", "calculator-somaj"].includes(c.slug) ? "Beneficii" : "Salariu",
}));
export const POSTS = CONTENT.filter(c => c.kind === "guide").map(p => ({ ...p, cats: p.categories, to: p.path, updated: p.modified }));
export const NAV = [
  { label: "Calculator Salariu Net", to: "/" }, { label: "Calculator TVA", to: "/calculator-tva" }, { label: "Verificare TVA", to: "/verificare-tva" },
  { label: "Toate calculatoarele", children: CALCULATORS.filter(c => !c.live).map(c => ({ label: c.name, to: c.to })) },
];
export const FOOTER_LINKS = [
  { label: "Despre noi", to: "/despre" }, { label: "Contact", to: "/contact" }, { label: "Politica de confidențialitate", to: "/politica-de-confidentialitate-2" }, { label: "Termeni și condiții", to: "/termeni-si-conditii" },
];
export const GUIDE_LINKS = [
  { label: "Blog", to: "/blog" }, { label: "Salariu Minim", to: "/salariu-minim-pe-economie" }, { label: "Codul Fiscal", to: "/codul-fiscal" },
  { label: "Salariu", to: "/categorie/salariu" }, { label: "TVA", to: "/categorie/tva" },
];
export const TRUST = "Gratuit pentru totdeauna, calcule nelimitate, fără înregistrare.";
export function searchContent(query: string) {
  const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("ro");
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  return words.length ? CONTENT.filter(c => c.kind !== "info" && words.every(w => normalize(`${c.title} ${c.excerpt}`).includes(w))) : [];
}
export function filterGuides(category: string) { return POSTS.filter(p => category === "Toate" || p.categories.includes(category)); }
export function previewHref(href: string) {
  try {
    const url = new URL(href, "https://calculator-salariunet.ro");
    if (["calculator-salariunet.ro", "www.calculator-salariunet.ro", "dev-calculator-salariunet-ro.pantheonsite.io"].includes(url.hostname)) {
      const id = Number(url.searchParams.get("page_id") ?? url.searchParams.get("p"));
      if (id) return CONTENT.find(c => c.id === id)?.path ?? null;
      const path = url.pathname.replace(/\/$/, "") || "/";
      if (path === "/calculator-salariu-net") return "/";
      if (/\/(category|categorie)\/(salariu|tva)$/.test(path)) return `/categorie/${path.split("/").at(-1)}`;
      if (path === "/blog" || CONTENT.some(c => c.path === path)) return path + url.hash;
      return null;
    }
    return /^(https?:|mailto:|tel:)/.test(url.protocol) ? href : null;
  } catch { return null; }
}
