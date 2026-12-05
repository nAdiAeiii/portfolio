# Engineering portfolio — Network Architecture

A single-page portfolio in one self-contained file: `index.html` (HTML, CSS and vanilla JavaScript inline).
There is no build step, no package install and no backend. Open `index.html` in any modern browser.
The only external request is Google Fonts; without it, system fonts are used.

## Replacing placeholders

Search `index.html` for `PLACEHOLDER`. Every value that still needs real information is marked:

| What | Where |
|---|---|
| Resume | Contact section: turn the `<span class="ends__val placeholder">` into an `<a href="…">` and remove `placeholder` |
| Puppy-S: current status, write-up link | Projects section, first entry (the “Status: placeholder” badge too) |
| Grooming-Dogs.com: technologies beyond WordPress, write-up link | Projects section, second entry |

The **Copy** button for email turns on automatically once the address no longer uses `example.`.

## Skill statuses

Each skill item has a status dot and matching screen-reader text:

| Class | Status | `sr-only` text |
|---|---|---|
| `st--u` | Used in projects | `: used in projects` |
| `st--p` | Practising | `: practising` |
| `st--s` | Studying | `: studying` |
| `st--x` | Exploring | `: exploring` |

## Technical notes

There are no notes yet, so the section shows an empty-state line and the list of topic areas.
Add each note as `<li data-topic="Topic">…</li>` inside `<ul class="notes" data-notes>`
(see the `.note-item` styles for the expected markup). As soon as one note exists,
the empty-state line hides and topic filters are built automatically.

## Project flow diagrams

The information-flow diagrams are hidden until their content is approved.
An HTML comment marks where each returns, after the facts list in each project.
The `.flow` and `.chain` styles are still in the stylesheet.

## Editing the hero graph

The adjacency list markup is the single data source for both views.
Each `<li data-hub="id" data-links="other-ids" data-topics="a, b">` is one hub.
The script reads these attributes and builds the graph and the list rows from them.
Links are symmetric, so a link needs to be listed on only one side.
Optional `data-name` and `data-short` set a full and a compact label.
`data-links` and `data-topics` may be empty: a hub with neither reads “→ centre”.
The letter in the centre comes from `data-core` on `<figure class="diagram">`.
Update the static rows inside each `<li>` to match; they are what shows without JavaScript.

## Project signatures

`<svg data-sig data-n="48" data-k="2">`: points on a circle joined by i → i·k mod n.
Give each new project its own `k` (for example 3, 5 or 11).

## Behaviour

- **Theme:** follows the system setting on first visit. The toggle choice is saved in `localStorage` as `theme`.
- **Motion:** respects `prefers-reduced-motion`; packet animation and smooth scrolling turn off.
- **Without JavaScript:** the adjacency list stays readable, all content shows, and the section list is always visible on mobile.
