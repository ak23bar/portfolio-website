export type DeskHotspot = {
  id: string
  label: string
  title: string
  body: string
}

/** Clickable desk parts. Layers map identity without employer branding. */
export const deskHotspots: DeskHotspot[] = [
  {
    id: 'hardware',
    label: 'Hardware',
    title: 'Foundations',
    body: 'Computer engineering roots: digital systems, embedded work, FPGA acceleration, and hardware/software co-design. The base everything else sits on.',
  },
  {
    id: 'systems',
    label: 'Systems',
    title: 'Infrastructure',
    body: 'Software platforms, cloud, data, and production reliability. How pieces become systems that hold up in practice.',
  },
  {
    id: 'agents',
    label: 'Agents',
    title: 'Intelligent systems',
    body: 'Agentic AI, evaluation, governance, and human gates. Independent work on SAGE and SEEM, plus enterprise AI engineering in production settings.',
  },
  {
    id: 'people',
    label: 'People',
    title: 'Teaching and community',
    body: 'Mentorship, tutoring, career advising, public speaking, and Global Shapers. Technology connected to people and institutions.',
  },
]

export const deskDefault = {
  title: 'A desk built like a stack',
  body: 'Click the chassis, screen, notebook, or side terminal. Each layer is a part of how I work: foundations up through agents and people.',
} as const
