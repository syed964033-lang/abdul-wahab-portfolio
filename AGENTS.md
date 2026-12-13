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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Header and floating contact badges share logo SVGs from the social-icons module; this keeps their brand artwork identical.
- Floating contact badges use separate motion lanes below the stationary logo; bounded travel keeps them clear of the logo and one another on mobile and desktop.
- Personal details (name, role, contact links) live in `src/lib/profile.ts`; components read from it. Why: one place to update when the owner sends real details.
- The two-tone name with signature is `BrandName` (`src/components/brand-name.tsx`), sized by the parent's font-size. Why: header, intro and footer must stay identical.
- Colors, gradients, shadows and animations are tokens/utilities in `src/styles.css`; no hard-coded color classes in components.
- Any video or large media is a CDN asset (`*.asset.json` pointer); the binary never goes in the repo. Why: large binaries block commits.
