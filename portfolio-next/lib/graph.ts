import type { Hub } from '@/content/site'

export type Graph = {
  hubs: Hub[]
  /** Cross links as [lower index, higher index], each once. */
  cross: [number, number][]
  neighbours: (i: number) => number[]
  nodeCount: number
  linkCount: number
}

/** Builds the graph from the hub list: links are symmetric and de-duplicated. */
export function buildGraph(hubs: Hub[]): Graph {
  const index = new Map(hubs.map((h, i) => [h.id, i]))
  const seen = new Set<string>()
  const cross: [number, number][] = []
  hubs.forEach((h, i) => {
    h.links.forEach((id) => {
      const j = index.get(id)
      if (j === undefined) return
      const pair: [number, number] = [Math.min(i, j), Math.max(i, j)]
      const key = pair.join('-')
      if (!seen.has(key)) { seen.add(key); cross.push(pair) }
    })
  })
  const neighbours = (i: number) =>
    cross.filter((c) => c[0] === i || c[1] === i).map((c) => (c[0] === i ? c[1] : c[0]))
  const nTopics = hubs.reduce((s, h) => s + h.topics.length, 0)
  return {
    hubs,
    cross,
    neighbours,
    nodeCount: 1 + hubs.length + nTopics,
    linkCount: hubs.length + nTopics + cross.length,
  }
}

/** Text of one adjacency-list row: "→ A, B" plus a second line of topics. */
export function rowParts(g: Graph, i: number) {
  const nb = g.neighbours(i)
  const h = g.hubs[i]
  const topics = h.topics.length ? 'topics: ' + h.topics.join(', ') : ''
  // No cross links: the row already reads "→ centre", so the second line only lists topics, if any.
  const line2 = nb.length ? (topics ? topics + ' · + centre' : '+ centre') : topics
  return { to: nb.map((j) => g.hubs[j].name), line2 }
}
