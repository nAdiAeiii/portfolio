# Engineering portfolio — Network Architecture (Next.js)

The single-page portfolio, rebuilt with Next.js 16 (App Router), React 19 and TypeScript.
Design, content and behaviour match the original `index.html` version.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # development server on http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # TypeScript check only
```

The fonts (Space Grotesk, Inter, JetBrains Mono) are downloaded once at build time by `next/font`
and served from the site itself, so visitors' browsers never contact Google.

## Where things live

| Path | What it holds |
|---|---|
| `content/site.ts` | **All page content**: text, graph hubs, skills, projects, notes, contact details |
| `app/layout.tsx` | `<html>`, fonts, title and description, the theme script that runs before first paint |
| `app/page.tsx` | Page structure: header, sections, footer |
| `app/globals.css` | The stylesheet (unchanged from the original, apart from the font variables) |
| `components/` | One component per section; `Header`, `Diagram`, `NotesList` and `CopyButton` are the interactive (client) parts |
| `lib/graph.ts` | Builds the hero graph from the hub list |
| `lib/signature.ts` | Project signature geometry |

To change any text, edit `content/site.ts` only.

## Replacing placeholders

Search `content/site.ts` for `PLACEHOLDER`.

| What | Where in `content/site.ts` |
|---|---|
| Resume | `contact.endpoints`: add the PDF under `public/` (e.g. `public/resume.pdf`) and set `href: '/resume.pdf'` |
| Puppy-S: current status, status badge, write-up link | `projects.items[0]`: `status`, `badge`, `links` |
| Grooming-Dogs.com: technologies beyond WordPress, write-up link | `projects.items[1]`: `technologies`, `links` |

A value without `href`, or marked `placeholder: true`, is shown in the muted placeholder style.

## Skill statuses

Each item in `skills.categories` has a `status`: `used` (Used in projects), `practising`, `studying` or `exploring`.
The status dot and the screen-reader text follow automatically.

## Technical notes

`notes.items` is empty, so the section shows the empty-state line and the topic areas.
Add notes as `{ topic, title, meta, href? }`. Once there is at least one, the empty state
disappears and the topic filters appear.

## Hero graph

`graph.hubs` is the single data source for both the graph and the adjacency list.
`links` are symmetric (list each on one side only), and `links` and `topics` may be empty.
`short` is the label used on narrow screens. `graph.core` is the letter in the centre.

## Project signatures

`signature: { n, k }`: n points on a circle joined by i → i·k mod n. Give each new project its own `k`.
Signatures are computed on the server, so they show even without JavaScript.

## Project flow diagrams

Hidden until their content is approved. A comment in `components/Projects.tsx` marks where they return;
the `.flow` and `.chain` styles are still in the stylesheet.

## Behaviour

- **Theme:** follows the system setting on first visit; the toggle choice is saved in `localStorage` as `theme`.
- **Motion:** respects `prefers-reduced-motion`; packet animation and smooth scrolling turn off.
- **Without JavaScript:** all content shows, the adjacency list stays readable, and the section list is always visible on mobile.

## Hosting

This is a full Next.js app (not a static export): host it on a Node.js server (`npm run build && npm start`)
or a platform that runs Next.js, such as Vercel. Nothing has been deployed.
