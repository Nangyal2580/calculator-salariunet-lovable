import { createFileRoute } from "@tanstack/react-router";
import { GuideArchive } from "@/components/site/GuideArchive";
export const Route = createFileRoute("/categorie/salariu")({
 head: () => ({ meta: [{title:"Salariu — arhiva ghidurilor | Calculator Salariu Net"},{name:"description",content:"Arhiva ghidurilor Salariu din Calculator Salariu Net."},{property:"og:title",content:"Ghiduri Salariu — Calculator Salariu Net"},{property:"og:description",content:"Articole din categoria Salariu."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}] }),
 component: Archive,
});
function Archive() { return <GuideArchive category="Salariu" />; }
