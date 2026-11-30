import { createFileRoute } from "@tanstack/react-router";
import { CalculatorPreview } from "@/components/site/CalculatorPreview";
import { sourceHead } from "@/lib/source-content";
import page from "@/content-v2/pages/calculator-tva.json";
export const Route = createFileRoute("/calculator-tva")({ head: () => sourceHead(page), component: Tva });
function Tva() { return <CalculatorPreview page={page} />; }
