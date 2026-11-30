import { createFileRoute } from "@tanstack/react-router";
import { GuideArchive } from "@/components/site/GuideArchive";
export const Route = createFileRoute("/blog")({
 head: () => ({ meta: [{title:"Blog — ghiduri despre salarii și TVA | Calculator Salariu Net"},{name:"description",content:"Ghiduri despre salarii, contribuții, drepturi de angajat și TVA în România."},{property:"og:title",content:"Blog — Calculator Salariu Net"},{property:"og:description",content:"Ghiduri despre salarii și TVA în România."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}] }),
 component: Blog,
});
function Blog() { return <GuideArchive />; }
