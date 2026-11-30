import { createFileRoute } from "@tanstack/react-router";
import { CalculatorPreview } from "@/components/site/CalculatorPreview";
import { sourceHead } from "@/lib/source-content";
import page from "@/content-v2/pages/calculator-somaj-tehnic.json";
export const Route = createFileRoute("/calculator-somaj-tehnic")({
 head: () => sourceHead(page),
 component: Page,
});
function Page() { return <CalculatorPreview page={page} />; }
