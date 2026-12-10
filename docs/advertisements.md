# Advertisement placements

Fibonacci Visualized currently uses Google AdSense Auto ads. AdSense controls where responsive ads appear; the site should not display empty manual-ad placeholders alongside those placements.

## Current behavior

- No decorative "Advertisement / Ad space" placeholders or empty sidebar rails are rendered.
- The shared AdvertisementLayout remains as a lightweight integration point for future manual ad units.
- Google Auto ads can choose placements and formats based on its settings and the available page content.
- The site does not load a second AdSense script or create duplicate ad requests in application code.

## Protecting the learning experience

Review the Auto ads preview in AdSense before enabling or retaining placements. Exclude pages or areas where ads would interrupt the experience, especially:

- The interactive sequence lab and its controls.
- Calculators, equation tools, and other interactive workspaces.
- Quizzes, answer controls, and educational interactions.
- Any area where an ad could be mistaken for navigation, a button, or learning content.

Prefer natural breaks between complete sections. Do not place ads over, inside, or immediately adjacent to interactive controls, canvases, charts, or forms. Keep ad density conservative and check desktop, tablet, and mobile previews.

These placement exclusions and density controls should be configured in the AdSense Auto ads settings; CSS cannot reliably control Google's dynamically inserted ads.

## Future manual placements

Do not add manual sidebar slots while Auto ads is handling placement. If a deliberate left/right desktop layout is desired later, first review Auto ads performance and disable or exclude overlapping automatic placements. Then:

1. Add provider-approved responsive ad components with real slot IDs.
2. Load the AdSense script once, asynchronously, through the shared application layout.
3. Keep manual units outside interactive visualizations, canvases, controls, quizzes, and forms.
4. Test layout stability and reading flow across desktop, tablet, and mobile.
5. Review consent, privacy, and regional requirements before enabling personalized advertising.

Never invent publisher or slot IDs, and never use fixed overlays that obstruct page interaction.
