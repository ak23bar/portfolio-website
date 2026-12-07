export type ArcadeGameId = 'runner' | 'snake' | 'tiles'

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
    id: 'tiles',
    title: 'Merge Board',
    blurb: 'Slide and merge powers of two.',
    status: 'live',
  },
]

export const arcadeDefaultId: ArcadeGameId = 'runner'
