import { createFileRoute } from "@tanstack/react-router";
import { SourcePageView } from "@/components/site/SourceArticle";
import { sourceHead } from "@/lib/source-content";
import page from "@/content-v2/pages/salariu-brut-vs-net.json";
export const Route = createFileRoute("/salariu-brut-vs-net")({
 head: () => sourceHead(page),
 component: Page,
});
function Page() { return <SourcePageView page={page} />; }
