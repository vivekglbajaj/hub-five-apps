# Hub: five apps, one home
Static app (HTML/CSS/JS, no build). Run: `python3 -m http.server 8000`.
- **Navigation:** sidebar (tab bar on phones). "View as" shows a two-app user (Editor: Projects, Clients); other apps tuck under "More apps".
- **Home:** what needs attention today across apps, split into Waiting on us / Waiting on client, late first.
- **Client page ("Before the call"):** last client message on top, then both waiting lists, then one fact card per app.
- **Design system:** `#/design`: colour, type, spacing, button, input, tags, table row, tabs, alert, empty state.
- **Data:** `data.js` (sample). Each item has `waiting: "us" | "client"`.
- **Not done:** real routing per app, dark-mode toggle (follows system), tests.
- **AI use:** Claude drafted the structure and code; I reviewed and edited it.
