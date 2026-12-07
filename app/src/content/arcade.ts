export type ArcadeGameId = 'runner' | 'snake' | 'packets' | 'cache' | 'agents'

export type ArcadeGameMeta = {
  id: ArcadeGameId
  title: string
  blurb: string
  status: 'live' | 'soon'
}

export const arcadeGames: ArcadeGameMeta[] = [
  {
    id: 'runner',
    title: 'Signal Run',
    blurb: 'Jump the packets. Endless desk runner.',
    status: 'live',
  },
  {
    id: 'snake',
    title: 'Trace Snake',
    blurb: 'Steer the trace. Eat hops. Don’t collide.',
    status: 'live',
  },
  {
    id: 'packets',
    title: 'Packet Sort',
    blurb: 'Route TCP, UDP, RPC, and agent messages into the right lane.',
    status: 'live',
  },
  {
    id: 'cache',
    title: 'Cache Hit',
    blurb: 'Keep the working set hot. Misses cost score.',
    status: 'live',
  },
  {
    id: 'agents',
    title: 'Agent Loop',
    blurb: 'Order search, code, and verify before the budget hits zero.',
    status: 'live',
  },
]

export const arcadeDefaultId: ArcadeGameId = 'runner'
