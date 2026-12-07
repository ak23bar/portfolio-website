import { Accomplishments } from './components/Accomplishments'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { SelectedWork } from './components/SelectedWork'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import './App.css'

export default function App() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className="app-shell">
      <a className="skip-link" href="#accomplishments">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero reducedMotion={reducedMotion} />
        <Accomplishments reducedMotion={reducedMotion} />
        <SelectedWork reducedMotion={reducedMotion} />
      </main>
      <Contact />
    </div>
  )
}
