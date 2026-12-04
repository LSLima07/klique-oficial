<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep conversion Hero UI in its component and segment data/WhatsApp context in a browser-safe helper; this keeps the home composition stable and business mappings independently testable.
- Portfolio cards link directly to supplied live storefronts in a new tab; entries without supplied URLs use contextual WhatsApp inquiries rather than invented links.
- Keep the optional storefront simulator in a dedicated dialog component with browser-safe preview/contact helpers; the primary Hero CTA opens the selected segment's WhatsApp message directly.
- The main portfolio uses an asymmetric bento grid with project-specific colors and honest status labels; preview and in-development projects are never presented as completed success cases.
- Keep the three-step process in a dedicated presentational component and commercial limits in the browser-safe plans helper so delivery and pricing rules stay independently testable.
- Keep conversion estimates and their assumptions in a browser-safe helper with concrete tests; SSR must show final comparison values before animation starts.
