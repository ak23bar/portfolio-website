import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Header } from './components/Header'
import { HomePage } from './pages/HomePage'
import { NowPage } from './pages/NowPage'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <a className="skip-link" href="#now">
          Skip to content
        </a>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/now" element={<NowPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
