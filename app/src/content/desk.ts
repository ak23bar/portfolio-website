export type DeskHotspot = {
  id: string
  label: string
  title: string
  body: string
}

/** Clickable desk parts: visitor-facing insights, not a personal résumé. */
export const deskHotspots: DeskHotspot[] = [
  {
    id: 'hardware',
    label: 'Hardware',
    title: 'Foundations',
    body: 'Software never runs on magic. Every model, API, and app eventually becomes voltages, memory, and timing on real silicon. When you understand that layer, bottlenecks stop looking mysterious and start looking like physics.',
  },
  {
    id: 'systems',
    label: 'Systems',
    title: 'Infrastructure',
    body: 'A system is not a pile of services. It is the contracts between them: what fails, what retries, what is durable, and who owns the blast radius. Good infrastructure makes change boring, which is usually the goal.',
  },
  {
    id: 'agents',
    label: 'Agents',
    title: 'Intelligent systems',
    body: 'An agent is software that can choose tools and take actions. The hard part is rarely the model. It is permission, memory, evaluation, and knowing when a human should stay in the loop before something irreversible happens.',
  },
  {
    id: 'people',
    label: 'You',
    title: 'You are part of the system',
    body: 'Technology only matters when someone uses it, questions it, or teaches it. If you are exploring this desk, you are already in the loop. Bring a problem, a question, or an idea. The interesting work starts in conversation.',
  },
]

export const deskDefault = {
  title: 'Walk up to the desk',
  body: 'Sit down, then open a layer. Each one is a short insight about how modern systems fit together, from silicon up to the people who use them.',
} as const
