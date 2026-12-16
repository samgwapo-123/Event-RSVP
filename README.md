# Shanen · A Tale of Eighteen

Local invitation mockup in React, TypeScript and Vite. Tested with Node 24 and Chrome.

```sh
npm ci
npm run dev
```

Open the address Vite prints. Activate the rose or press Enter with the envelope focused. The top-right note toggles an original synthesized music-box loop. Return to the envelope from the closing message to replay. Replies exist only in component state and clear on replay or refresh.

## Editing

- src/event.ts holds the event, ISO timestamp, time zone, schedule, palette and portrait list. Keep the timestamp offset and zone consistent.
- src/Cover.tsx controls the opening timeline and music. CSS masks sample the flap, pocket and rose from the same transparent envelope image. Preserve its canvas proportions or adjust the masks in src/style.css.
- src/main.tsx contains the invitation sections, editable SVG outfit sketches and gallery. public contains local images, texture and font notices. See REFERENCE.md and assets.txt for provenance and limitations.
- The Maps link opens a venue search. No map services or remote assets load on the page.

## Verification

```sh
node qa/unit.mjs
npm run build
npm run qa -- --cli
npm run preview
```

The test starts its own preview at 127.0.0.1 port 5193 and uses installed Chrome. Screenshots go to qa/shots. Omit --cli to skip the additional Playwright CLI capture. Serve dist from a site root. No backend or environment variables required.
