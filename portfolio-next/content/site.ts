/* =========================================================================
   All page content lives here. Components only render it.
   Anything marked `placeholder: true` is shown in the muted placeholder
   style until real information replaces it.
   ========================================================================= */

export type Status = 'used' | 'practising' | 'studying' | 'exploring'

export type Hub = {
  id: string
  name: string
  /** Compact label for narrow graphs. */
  short?: string
  /** Cross links to other hub ids. Symmetric: list each link on one side only. */
  links: string[]
  topics: string[]
}

export type Chip = { name: string; placeholder?: boolean }
export type ProjectLink = { label: string; href?: string }

export type Project = {
  id: string
  name: string
  signature: { n: number; k: number }
  badge: { text: string; variant: 'placeholder' | 'prepared' }
  overview: string
  status: { text: string; placeholder?: boolean }
  role: string
  technologies: Chip[]
  links: ProjectLink[]
}

export type Note = { topic: string; title: string; meta: string; href?: string }

export type Endpoint = {
  kind: 'email' | 'github' | 'linkedin' | 'resume'
  value: string
  href?: string
  /** Email only: where a line break may happen on narrow screens. */
  breakBefore?: string
}

export const site = {
  name: 'Nadia Ghorbani',
  title: 'Nadia Ghorbani — Engineering portfolio',
  description:
    'Portfolio of Nadia Ghorbani: building toward software and data engineering through Python, SQL, computer science fundamentals and hands-on projects.',
  footerRight: 'Network Architecture',
}

export const hero = {
  node: '/intro',
  nodeNote: '· software & data engineering, in progress',
  lead: 'I learn how systems work by understanding what happens beneath the surface.',
  sub: 'Building toward software and data engineering through Python, SQL, computer science fundamentals, and hands-on projects.',
  cta: { label: 'Explore projects', href: '#projects' },
  strip: [
    { term: 'Focus', value: 'Software & data engineering' },
    { term: 'Studying', value: 'Python · SQL · CS fundamentals' },
    { term: 'Exploring', value: 'Linux · Networking' },
    { term: 'Projects', value: 'Puppy-S · Grooming-Dogs.com' },
  ],
}

/** The hero graph and its adjacency list are both drawn from this one list. */
export const graph = {
  core: 'N',
  caption: 'topology / interests',
  hubs: [
    { id: 'python', name: 'Python', links: ['sql', 'dsa'], topics: ['object model'] },
    { id: 'sql', name: 'SQL', links: [], topics: [] },
    { id: 'dsa', name: 'Data structures', short: 'DSA', links: [], topics: ['arrays & lists', 'hash tables'] },
    { id: 'networking', name: 'Networking', links: ['linux'], topics: ['TCP/IP', 'DNS & HTTP'] },
    { id: 'linux', name: 'Linux', links: [], topics: ['command line'] },
    { id: 'swe', name: 'Software eng.', short: 'Soft. eng.', links: [], topics: [] },
  ] satisfies Hub[],
}

export const about = {
  title: 'How I approach learning',
  paragraphs: [
    'My path into engineering includes hands-on web projects: Puppy-S and Grooming-Dogs.com. These projects came before my current focused learning in Python, SQL, and computer science fundamentals.',
    'Today, my focus is Python, SQL, data structures, and strengthening my computer science fundamentals. Alongside these areas, I am exploring Linux and networking. I prefer to understand how something works beneath the surface and then build a small version of it.',
  ],
  principles: [
    { icon: 'search', title: 'Trace it to the source', text: 'When something works, I want to know why, down to the mechanism.' },
    { icon: 'build', title: 'Build the small version', text: 'Practical problems first; a working model beats a perfect plan.' },
  ] as const,
  areasLabel: 'Areas of learning · connected, not sequential',
  areas: [
    { title: 'Web projects', text: 'Where it started', now: false },
    { title: 'Python', text: 'Current focus', now: true },
    { title: 'SQL', text: 'Current focus', now: true },
    { title: 'CS fundamentals', text: 'Current focus, including data structures', now: true },
    { title: 'Linux & networking', text: 'Exploring', now: false },
  ],
}

export const statuses: Record<Status, { label: string; className: string }> = {
  used: { label: 'Used in projects', className: 'st--u' },
  practising: { label: 'Practising', className: 'st--p' },
  studying: { label: 'Studying', className: 'st--s' },
  exploring: { label: 'Exploring', className: 'st--x' },
}

export const skills = {
  title: 'Technical skills',
  lede: 'Five areas organise the tools and concepts by how I have used or am currently learning them.',
  note: 'Statuses describe how I have used or am learning each item; they are not ratings of expertise.',
  categories: [
    { name: 'Programming', items: [{ name: 'Python', status: 'studying' }, { name: 'Python object model', status: 'studying' }] },
    { name: 'Databases', items: [{ name: 'SQL fundamentals', status: 'studying' }] },
    { name: 'Computer science', items: [{ name: 'Arrays, lists, hash tables', status: 'studying' }] },
    {
      name: 'Systems & networking',
      items: [
        { name: 'Linux command line', status: 'exploring' },
        { name: 'TCP/IP model', status: 'exploring' },
        { name: 'DNS & HTTP', status: 'exploring' },
      ],
    },
    {
      name: 'Web platforms',
      items: [
        { name: 'WordPress', status: 'used' },
        { name: 'Astra', status: 'used' },
        { name: 'Elementor Free', status: 'used' },
        { name: 'Fluent Forms', status: 'used' },
        { name: 'Rank Math', status: 'used' },
      ],
    },
  ] satisfies { name: string; items: { name: string; status: Status }[] }[],
}

export const projects = {
  title: 'Selected projects',
  lede: 'Each project carries a signature: points on a circle joined by the rule i → i·k mod n. Same graph language as the topology, a different k for each project.',
  items: [
    {
      id: 'p1',
      name: 'Puppy-S',
      signature: { n: 48, k: 2 },
      badge: { text: 'Status: placeholder', variant: 'placeholder' }, // PLACEHOLDER: project status
      overview:
        'A content platform designed to help first-time puppy owners find clear, organised guidance and product-selection resources.',
      status: { text: 'Add the current state of the project.', placeholder: true }, // PLACEHOLDER
      role: 'I worked on the planning, content architecture, design, and WordPress implementation of the website.',
      technologies: [{ name: 'WordPress' }, { name: 'Astra' }, { name: 'Elementor Free' }, { name: 'Fluent Forms' }, { name: 'Rank Math' }],
      links: [
        { label: 'Live site', href: 'https://puppy-s.com/' },
        { label: 'Write-up: add URL' }, // PLACEHOLDER: write-up link
      ],
    },
    {
      id: 'p2',
      name: 'Grooming-Dogs.com',
      signature: { n: 48, k: 7 },
      badge: { text: 'Infrastructure prepared, not active', variant: 'prepared' },
      overview:
        'A dog-industry content platform designed as an editable digital asset, with commercial and lead-generation infrastructure prepared for future activation.',
      status: { text: 'Infrastructure prepared. Not yet generating leads or revenue.' },
      role: 'Developing and preparing this WordPress-based website as an editable digital asset.',
      technologies: [{ name: 'WordPress' }, { name: 'add stack', placeholder: true }], // PLACEHOLDER: technologies beyond WordPress
      links: [
        { label: 'Live site', href: 'https://grooming-dogs.com/' },
        { label: 'Write-up: add URL' }, // PLACEHOLDER: write-up link
      ],
    },
  ] satisfies Project[],
}

export const notes = {
  title: 'Technical notes',
  empty: 'Notes will appear here as they are written.',
  topicsLabel: 'Topic areas',
  topics: ['Python', 'Data structures', 'SQL', 'Linux', 'Networking', 'Software engineering'],
  /** Add notes here, e.g. { topic: 'Python', title: '…', meta: 'Draft', href: '/notes/…' }.
      Once there is at least one, the empty-state line hides and topic filters appear. */
  items: [] as Note[],
}

export const contact = {
  title: 'Contact',
  lede: 'Contact details and professional links will be added here when available.',
  endpoints: [
    { kind: 'email', value: 'nadiaghrr@gmail.com', href: 'mailto:nadiaghrr@gmail.com', breakBefore: '@' },
    { kind: 'github', value: 'github.com/nAdiAeiii', href: 'https://github.com/nAdiAeiii/' },
    { kind: 'linkedin', value: 'linkedin.com/in/nadia-ghorbani-7058aa194', href: 'https://ir.linkedin.com/in/nadia-ghorbani-7058aa194' },
    { kind: 'resume', value: 'Resume PDF: add file' }, // PLACEHOLDER: resume. Add a file under public/ and set href.
  ] satisfies Endpoint[],
}

/** Route order: the five section nodes after the introduction. */
export const sections = [
  { id: 'intro', label: 'Introduction' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'notes', label: 'Notes' },
  { id: 'contact', label: 'Contact' },
] as const
