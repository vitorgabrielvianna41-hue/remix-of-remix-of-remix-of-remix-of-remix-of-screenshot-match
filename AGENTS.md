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

## Application rules
- Keep the sales page at the index route and its reusable presentation pieces in `src/components/sales`; the requested experience is a single scrolling page.
- Centralize offer values in a browser-safe configuration module so pricing and purchase actions remain consistent.
- Keep the decorative page video in a reusable sales component with muted inline playback and reduced-motion handling; transparent page bands expose one shared background without blocking controls.
- Treat sample map illustrations as conceptual previews, not verified game locations; the seller has not supplied the actual guide assets.
- Leave checkout and guarantee duration unconfigured until supplied by the seller; never invent a payment destination or refund policy.

- Match the reference sales-page sequence with a headerless centered opening, preview, benefits, gallery, audience, consultation, included content, access steps, offer, social proof, guarantee, and FAQ; this keeps the single-page purchase journey consistent.

- Model guide quantity, proposed ending coverage, and verification status in the browser-safe offer configuration; presentation must distinguish proposed coverage from verified game facts.
- Keep earlier-edition testimonial quotes and images unchanged and label their edition; repurposing an offer must not manufacture new customer evidence.
- Render seller-supplied preview artwork intact and reuse the same asset pointer for the product artwork and its gallery entry; this prevents cropping, overlays, and divergent copies.
