# Advertisement placements

Fibonacci Visualized reserves responsive advertisement space through the shared Next.js root layout.

## Current behavior

- At widths from 1380px, the right-hand advertisement rail is displayed beside the page.
- At widths from 1720px, left and right advertisement rails are displayed around the main content.
- Below 1380px, the right-hand slot moves into normal document flow after the page content. The left rail is hidden.
- Slots have reserved minimum dimensions and are not fixed, sticky, or overlays.
- Every slot is labelled "Advertisement" and currently renders an inert "Ad space" placeholder.

## Activating a provider

No ad network is connected yet. Do not add a made-up publisher/client ID or slot ID.

When an ad provider account is ready:

1. Add the provider's verified publisher/client identifier through the appropriate environment variable or provider-approved configuration.
2. Replace the contents of `AdvertisementSlot` in `components/advertisement-layout.tsx` with a provider-specific, accessible slot component.
3. Configure distinct provider slot IDs for the left and right placements if the provider requires them.
4. Load the provider script once, asynchronously, and only in production. Defer slot initialization until the slot is near the viewport where supported.
5. Keep the reserved slot dimensions stable after the provider fills them, and do not render ads inside interactive visualizations, canvases, or controls.
6. Review the provider's consent, privacy, and regional requirements before enabling personalized advertising.

The provider integration must preserve the responsive breakpoints and must never use a fixed overlay or obstruct page interaction.
