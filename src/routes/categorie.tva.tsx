import { createFileRoute } from "@tanstack/react-router";
import { GuideArchive } from "@/components/site/GuideArchive";
export const Route = createFileRoute("/categorie/tva")({
 head: () => ({ meta: [{title:"TVA — arhiva ghidurilor | Calculator Salariu Net"},{name:"description",content:"Arhiva ghidurilor TVA din Calculator Salariu Net."},{property:"og:title",content:"Ghiduri TVA — Calculator Salariu Net"},{property:"og:description",content:"Articole din categoria TVA."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}] }),
 component: Archive,
});
function Archive() { return <GuideArchive category="TVA" />; }
