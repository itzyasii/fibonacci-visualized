# Advertisement placements

Fibonacci Visualized uses Google AdSense Auto ads. AdSense controls where responsive ads appear; the site should not display empty manual-ad placeholders alongside those placements.

## Integration

- The Google AdSense loader is included once in the root layout and is enabled only in production.
- The publisher verification meta tag remains in the document metadata.
- The site does not create manual ad units or duplicate ad requests.
- The root `ads.txt` file declares the publisher account using Google's required format.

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

## Review checklist outside the codebase

- Confirm the site's AdSense review status in the AdSense account; a connected site is not necessarily approved to serve ads.
- Configure a Google-certified consent management platform for visitors in the EEA, UK, and Switzerland when required by Google's consent rules.
- Review the Auto ads preview and exclude interactive areas where placements would interrupt use.
- After deployment, verify that `/ads.txt` is publicly reachable and that AdSense reports the publisher as authorized.
