import { AboutTeaser } from '../components/AboutTeaser'
import { AgentBuddy } from '../components/AgentBuddy'
import { Contact } from '../components/Contact'
import { Hero } from '../components/Hero'
import { Impact } from '../components/Impact'
import { NowSection } from '../components/NowSection'
import { Recognition } from '../components/Recognition'
import { SelectedWork } from '../components/SelectedWork'

export function HomePage() {
  return (
    <>
      <AgentBuddy />
      <Hero />
      <NowSection />
      <Recognition />
      <Impact />
      <SelectedWork />
      <AboutTeaser />
      <Contact />
    </>
  )
}
