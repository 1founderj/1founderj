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

## Founder Journey architecture
- Use plain semantic CSS in src/styles.css and Manrope, not Tailwind utilities in new site UI, to preserve the approved editorial identity.
- Keep the fixed eleven-project dataset in src/lib/projects.ts; use a validated dynamic /proyectos/$slug route for consistent individual pages.
- Project images must be actual public website captures; illustrative generated photography must be labelled and never attributed to clients.
- Keep unverified case scope, metrics and testimonials unpublished; collect missing source details internally before extending case copy.
- Contact submissions validate with the shared Zod schema client-side and in createServerFn; store only through the server admin client with no visitor read policies.
- Notify the Lovable project owner after successful contact storage; notification failure must not erase or misreport the stored inquiry.
- Public contact values live in src/lib/site.ts and remain empty until authorized real details are supplied.
