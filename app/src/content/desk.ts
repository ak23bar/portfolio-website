export type DeskHotspot = {
  id: string
  label: string
  title: string
  body: string
}

/** Clickable desk parts: technical fun facts aimed at engineers. */
export const deskHotspots: DeskHotspot[] = [
  {
    id: 'hardware',
    label: 'Hardware',
    title: 'Foundations',
    body: 'Cache misses often cost more than ALU work. A DRAM row buffer hit can be ~10× cheaper than a row miss, which is why tiling, prefetch, and data layout beat “faster code” that thrashes memory. Timing closure is not a compile warning. It is a proof the silicon can meet the clock.',
  },
  {
    id: 'systems',
    label: 'Systems',
    title: 'Infrastructure',
    body: 'At-least-once delivery plus non-idempotent writes is how you invent duplicate charges. CAP is a forced choice under partition, not a slogan. Most “mysterious” production bugs are retries, clocks, or two writers who both thought they were alone.',
  },
  {
    id: 'agents',
    label: 'Agents',
    title: 'Intelligent systems',
    body: 'Tool-calling agents fail like distributed systems: partial execution, stale context, and unsafe side effects. Temperature is not intelligence. Eval harnesses, typed tool schemas, and human gates before irreversible actions are what separate demos from something you can run twice.',
  },
  {
    id: 'people',
    label: 'You',
    title: 'You are in the loop',
    body: 'The best debugging tool is still a precise question. If you are reading this, you already changed the system by observing it. Bring a failure mode, a design constraint, or a weird edge case. That is usually where the real engineering starts.',
  },
]

export const deskDefault = {
  title: 'Walk up to the desk',
  body: 'Sit down, then open a layer. Short technical notes from silicon to agents, written for people who like knowing why systems break.',
} as const
