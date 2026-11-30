import { describe, expect, it } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";
import { CONTENT, CALCULATORS, POSTS, NAV, FOOTER_LINKS, filterGuides, searchContent } from "@/lib/site-data";
import { PREVIEW_EXAMPLES } from "@/lib/preview-examples";

describe("WordPress revision inventory", () => {
 it("covers all 57 content items", () => expect(CONTENT).toHaveLength(57));
 it("covers fourteen calculators", () => expect(CALCULATORS).toHaveLength(14));
 it("preserves eleven unpublished calculators", () => expect(CALCULATORS.filter(c=>!c.live)).toHaveLength(11));
 it("covers thirty-nine guides", () => expect(POSTS).toHaveLength(39));
 it("preserves thirty-seven unpublished guides", () => expect(POSTS.filter(p=>p.status==='draft')).toHaveLength(37));
 it("has four primary header items", () => expect(NAV).toHaveLength(4));
 it("keeps all eleven draft tools in the dropdown", () => expect(NAV.at(-1)?.children).toHaveLength(11));
 it("uses distinct footer destinations", () => expect(FOOTER_LINKS.map(l=>l.to)).toEqual(['/despre','/contact','/politica-de-confidentialitate-2','/termeni-si-conditii']));
 it("preserves both Fiscal Code category memberships", () => {
  expect(filterGuides('Salariu').some(p=>p.slug==='codul-fiscal')).toBe(true);
  expect(filterGuides('TVA').some(p=>p.slug==='codul-fiscal')).toBe(true);
 });
 it("filters the exact category assignment counts", () => {
  expect(filterGuides('Salariu')).toHaveLength(24); expect(filterGuides('TVA')).toHaveLength(16);
 });
 it("searches draft calculators and guides without requiring diacritics", () => {
  expect(searchContent('drepturi de autor').some(c=>c.slug==='calculator-drepturi-de-autor')).toBe(true);
  expect(searchContent('deducerea personala').some(c=>c.slug==='deducerea-personala')).toBe(true);
 });
 it("matches every content destination and both archive routes", () => {
  const router=createRouter({routeTree,context:{queryClient:new QueryClient()}});
  for(const path of [...CONTENT.map(c=>c.path),'/blog','/categorie/salariu','/categorie/tva']) {
   const last=router.matchRoutes(path).at(-1); expect(last?.routeId,path).not.toBe(rootRouteId); expect(last?._notFound,path).not.toBe(true);
  }
 });
});
describe("Literal fixed examples — no calculation engine",()=>{
 const expected: Record<string,string> = {'calculator-salariu-net':'2.981 lei','calculator-tva':'1.210 lei','calculator-dividende':'39.570 lei','calculator-concediu-odihna':'1.810,69 lei','calculator-ore-suplimentare':'296 lei','calculator-pfa':'54.990 lei','calculator-somaj-tehnic':'2.726 lei','calculator-diurna':'247 lei','calculator-crestere-copil':'5.100 lei / lună'};
 for(const [slug,value] of Object.entries(expected)) it(`preserves the ${slug} recorded result`,()=>expect(PREVIEW_EXAMPLES[slug]?.value).toBe(value));
});
