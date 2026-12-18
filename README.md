# Designing Trust for Autonomous Futures

Seven Fall 2026 projects from Design Thinking at NYU Shanghai, taught by Helena Rong. Each project explores how people decide what to delegate to an AI agent and how they can verify or challenge its decisions.

## Running the site

Use Node.js 24. Install the locked dependencies with `npm ci`, then run `npm run dev`. For a production build, run `npm run lint` and `npm run build`. Preview the resulting `dist` folder with `npm run preview`.

## Content

- `src/course.json` holds the course premise, final prompt and guiding questions.
- `src/fall.json` holds the seven projects in display order. Each short description is a sentence from its full summary. The descriptions draw on team documentation, with edits for third-person narration and clarity.
- `public/fall` contains the teams’ diagrams, screenshots, walkthroughs and demo videos prepared for the web. The homepage previews come from their recordings.
- `src/Edition.jsx` and `src/edition.css` render the index, project pages and media viewers. Each project can be linked directly with `#projects/fall-2026/` followed by its project ID.

The public edition of Muse in *See You in Shanghai* omits Instagram photos, account identifiers and links to individual posts. Some images are blurred and the recording is shortened. The simulation runs inside a sandboxed frame. Agent Court and Nezha use recorded demos because live access is restricted.

Student work is credited on the individual project pages. Font notices for Archivo Black and IBM Plex Mono are in `licenses/`.
