import { createFileRoute } from "@tanstack/react-router";
import { SourcePageView } from "@/components/site/SourceArticle";
import { sourceHead } from "@/lib/source-content";
import page from "@/content-v2/pages/tichete-de-masa.json";
export const Route = createFileRoute("/tichete-de-masa")({
 head: () => sourceHead(page),
 component: Page,
});
function Page() { return <SourcePageView page={page} />; }
