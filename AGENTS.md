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

- Product catalog lives in `src/lib/products.ts` (prices in cents); pages read it from there. Why: one source for cards, product page and cart totals.
- Cart math is pure functions in `src/lib/cart.ts`, tested in `src/test/cart.test.ts`; `src/components/cart-context.tsx` only holds state. Why: totals stay testable without React.
- Shared header, footer and cart drawer are mounted in `src/routes/__root.tsx`. Why: every page shares one cart.
- Colors, fonts and the hard-shadow/outline utilities are tokens in `src/styles.css`; components use those tokens, not raw color classes. Why: the brand palette changes in one place.
- Site copy is Brazilian Portuguese. Why: the audience is in Brazil.
