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
    blurb: 'Eat the hops. Coming soon.',
    status: 'soon',
  },
  {
    id: 'tiles',
    title: 'Merge Board',
    blurb: '2048-style tiles. Coming soon.',
    status: 'soon',
  },
]

export const arcadeDefaultId: ArcadeGameId = 'runner'
