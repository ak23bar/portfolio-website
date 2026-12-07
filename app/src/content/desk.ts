export type DeskHotspot = {
  id: string
  label: string
  title: string
  body: string
}

/** Clickable desk parts. Personal + technical, first person. */
export const deskHotspots: DeskHotspot[] = [
  {
    id: 'hardware',
    label: 'Hardware',
    title: 'Foundations',
    body: 'FPGA work on PocketFilter for real-time DNA detection, bare-metal and embedded systems, ARM, digital design, and the Northwestern hls4ml program. This is the layer where I learn how computation actually runs.',
  },
  {
    id: 'systems',
    label: 'Systems',
    title: 'Infrastructure',
    body: 'Full-stack platforms, APIs, databases, cloud, CI, and multi-tenant SaaS. From MLS property search to RAG systems and production services, I care about architecture that stays reliable when other people depend on it.',
  },
  {
    id: 'agents',
    label: 'Agents',
    title: 'Intelligent systems',
    body: 'Governed agentic execution, evaluation, and human gates. SAGE and SEEM are where I explore persistent context and authorization; enterprise AI work is where those ideas have to survive real workflows.',
  },
  {
    id: 'people',
    label: 'You',
    title: 'This is for you',
    body: 'If you are hiring, collaborating, mentoring, or just curious, start a conversation. I teach, advise, and build with people, not only for systems. Reach out and tell me what you are working on.',
  },
]

export const deskDefault = {
  title: 'Walk up to the desk',
  body: 'Sit in the chair, then open a layer: foundations, infrastructure, agents, or you. Each one is a real part of how I work.',
} as const
