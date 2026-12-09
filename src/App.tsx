import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import LiveDropPage from './pages/LiveDropPage'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import About from './pages/About'
import Editorial from './pages/Editorial'
import ContentGuidelines from './pages/ContentGuidelines'
import FAQPage from './pages/FAQPage'
import HowItWorksPage from './pages/HowItWorksPage'
import TeamPage from './pages/TeamPage'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/live-drop" element={<LiveDropPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      {/* [DRAFT FEATURE] Editorial Hub is preserved in codebase but deactivated from public routing.
          To reactivate, uncomment the line below: */}
      {/* <Route path="/editorial" element={<Editorial />} /> */}
      <Route path="/guidelines" element={<ContentGuidelines />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/about" element={<About />} />
      <Route path="/team" element={<TeamPage />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
