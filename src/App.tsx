import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollManager from './components/ScrollManager'
import Home from './pages/Home'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'
import RiskDisclaimer from './pages/RiskDisclaimer'

export default function App() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <ScrollManager />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/risk-disclaimer" element={<RiskDisclaimer />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}
