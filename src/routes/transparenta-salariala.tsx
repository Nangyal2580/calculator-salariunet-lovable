import { createFileRoute } from "@tanstack/react-router";
import { SourcePageView } from "@/components/site/SourceArticle";
import { sourceHead } from "@/lib/source-content";
import page from "@/content-v2/pages/transparenta-salariala.json";
export const Route = createFileRoute("/transparenta-salariala")({
 head: () => sourceHead(page),
 component: Page,
});
function Page() { return <SourcePageView page={page} />; }
