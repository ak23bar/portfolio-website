import { AboutTeaser } from '../components/AboutTeaser'
import { AgentBuddy } from '../components/AgentBuddy'
import { Contact } from '../components/Contact'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { Hero } from '../components/Hero'
import { Impact } from '../components/Impact'
import { NowSection } from '../components/NowSection'
import { Recognition } from '../components/Recognition'
import { SelectedWork } from '../components/SelectedWork'

export function HomePage() {
  return (
    <>
      <ErrorBoundary label="buddy">
        <AgentBuddy />
      </ErrorBoundary>
      <ErrorBoundary label="hero">
        <Hero />
      </ErrorBoundary>
      <NowSection />
      <Recognition />
      <Impact />
      <SelectedWork />
      <AboutTeaser />
      <Contact />
    </>
  )
}
