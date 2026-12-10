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

## Project rules

- Scroll-driven motion (whale, depth gauge, darkness, sea floor) runs in the single requestAnimationFrame loop in `src/components/ocean/OceanScene.tsx` and writes element styles through refs; never mirror scroll position into React state. Why: per-frame re-renders make the dive stutter.
- Decorative scene values (bubbles, fish schools) are derived from the item index, never `Math.random()` at render. Why: server and browser markup must match.
- Page copy, facts and quiz data live in `src/lib/whale-content.ts`; components only render them. Why: text can change without touching layout or motion code.
- Animations and scene effects are `@utility` classes with keyframes in `src/styles.css`, each disabled under `prefers-reduced-motion`. Why: one place to tune or switch off motion.
- Sea-life imagery is photographic `.asset.json` pointers in `src/assets/`; no drawn SVG animals or plants. Why: the owner requires realistic sea life.
