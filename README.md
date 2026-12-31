# Portfolio of Abheesht Reddy Yanamala

**Agentic AI and Full Stack Engineer.** AI agents, MCP servers, RAG, cloud microservices and full stack applications, with the architecture behind each one.

### [View the portfolio](https://codecraftrx.github.io) | [Watch the two-minute film](https://codecraftrx.github.io/abheesht-yanamala/)

[![The opening of the portfolio, with the headline and portrait](public/media/preview.jpg)](https://codecraftrx.github.io)

## Engineering highlights

- **Architecture diagrams drawn from data.** Each system is described as a list of parts and connections. One component lays it out, draws the arrows and lets visitors step through the flow.
- **One diagram, every screen.** On a phone, the same data turns to run from top to bottom, so nothing needs a second version.
- **Fast first load.** Pages are rendered at build time, so the full text appears before any JavaScript runs.
- **Automated delivery.** Every push is type-checked, built and deployed by GitHub Actions.
- **Few dependencies.** React is the only library that ships to the browser. The diagrams, animation and layout are written from scratch.

Built with React, TypeScript, Vite, CSS and SVG. Hosted on GitHub Pages.

## Run it locally

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

## Change the content

All the text lives in `src/data`, so most updates don't touch a component.

| File          | What it holds                                             |
| ------------- | --------------------------------------------------------- |
| `profile.ts`  | Name, headline, introduction, email and links             |
| `career.ts`   | The experience tree: roles, dates, projects and awards    |
| `projects.ts` | Case studies and their architecture diagrams              |
| `research.ts` | Research projects                                         |
| `skills.ts`   | The skills table and the "Engineering principles" section |

To add a project, add an entry to `projects.ts`. Its diagram is drawn from the `nodes`, `edges` and `steps` you list. Use `exchanges` for a call that gets an answer back, and `boundary` to outline the parts of one service. To link to it from the tree, set `target` in `career.ts` to the project's `id`.

### Update the resume

Upload the new PDF to the `resume` folder, with any file name, and commit. The site picks the most recent one and publishes it at the same address, so links to it never break. Older versions can stay in the folder, but anyone can see them if the repository is public.

### Share the film

The film has its own page at `/abheesht-yanamala/`, built from `abheesht-yanamala/index.html`. To replace the film, save the new one over `public/media/abheesht-yanamala.mp4` and the link stays the same.

## How it works

- `ArchitectureDiagram` lays the boxes out with CSS grid, measures where they land, and draws the arrows between them. On phones the same diagram turns to run top to bottom.
- `Thread` draws the magenta line that starts at the tie in the portrait and becomes the trunk of the experience tree. It is laid out from the real position of the elements it passes. If you change the portrait, update `TIE` in `Thread.tsx`.
- `npm run build` checks the types, builds the site, then writes the finished HTML into `dist/index.html`, so the text is there before any JavaScript runs.

## Deploy

Every push to `main` or `master` builds and deploys the site through `.github/workflows/deploy.yml`.

One-time setup: in the repository, open Settings, then Pages, and set Source to **GitHub Actions**.
