<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Calculator Salariu Net redesign
- This app is a design preview of a WordPress/Kadence site, not a replacement; the live site stays on WordPress. Why: owner's brief forbids rebuilding functionality.
- Calculators in the preview show fixed example figures copied from the live tools; never add calculation logic here. Why: live calculator logic is protected.
- Shared site content (nav, calculators list, posts) lives in src/lib/site-data.ts. Why: one place mirrors the audited live inventory.

- Extract WXR into inert structured content via scripts/extract-wordpress.py; never import executable export HTML or scripts. Why: preserve source text while preventing calculator execution and global CSS leakage.
- Each exported item has an explicit route and source-derived head metadata; source-backed templates are shared. Why: keep all preview destinations discoverable without copying calculator logic.
- Preview category routes are local design destinations, not assertions of WordPress permalink settings. Why: WXR omits the live category base.
