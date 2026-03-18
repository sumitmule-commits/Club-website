import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Cursor from './components/Cursor'
import PageTransition from './components/PageTransition'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

// Projects
import ProjectsIndex from './pages/projects/ProjectsIndex'
import AlphaSense from './pages/projects/AlphaSense'
import BlockBasket from './pages/projects/BlockBasket'
import DivyaDrishti from './pages/projects/DivyaDrishti'
import Ishara from './pages/projects/Ishara'
import Kastkar from './pages/projects/Kastkar'
import KrishiSahayak from './pages/projects/KrishiSahayak'
import ParkPhase from './pages/projects/ParkPhase'
import Proximo from './pages/projects/Proximo'

// Team
import CoreTeam from './pages/team/CoreTeam'
import Alumni from './pages/team/Alumni'
import TeamCS from './pages/team/TeamCS'
import TeamENTC from './pages/team/TeamENTC'
import TeamElectrical from './pages/team/TeamElectrical'
import TeamMechanical from './pages/team/TeamMechanical'
import TeamDesign from './pages/team/TeamDesign'
import TeamFinances from './pages/team/TeamFinances'
import TeamMarketing from './pages/team/TeamMarketing'
import TeamLogistics from './pages/team/TeamLogistics'

function AppRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"  element={<PageTransition><Home /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />

        <Route path="/projects" element={<PageTransition><ProjectsIndex /></PageTransition>} />
        <Route path="/projects/alphasense"   element={<PageTransition><AlphaSense /></PageTransition>} />
        <Route path="/projects/blockbasket"  element={<PageTransition><BlockBasket /></PageTransition>} />
        <Route path="/projects/divya-drishti" element={<PageTransition><DivyaDrishti /></PageTransition>} />
        <Route path="/projects/ishara"       element={<PageTransition><Ishara /></PageTransition>} />
        <Route path="/projects/kastkar"      element={<PageTransition><Kastkar /></PageTransition>} />
        <Route path="/projects/krishi-sahayak" element={<PageTransition><KrishiSahayak /></PageTransition>} />
        <Route path="/projects/parkphase"    element={<PageTransition><ParkPhase /></PageTransition>} />
        <Route path="/projects/proximo"      element={<PageTransition><Proximo /></PageTransition>} />

        <Route path="/team/core"       element={<PageTransition><CoreTeam /></PageTransition>} />
        <Route path="/team/alumni"     element={<PageTransition><Alumni /></PageTransition>} />
        <Route path="/team/cs"         element={<PageTransition><TeamCS /></PageTransition>} />
        <Route path="/team/entc"       element={<PageTransition><TeamENTC /></PageTransition>} />
        <Route path="/team/electrical" element={<PageTransition><TeamElectrical /></PageTransition>} />
        <Route path="/team/mechanical" element={<PageTransition><TeamMechanical /></PageTransition>} />
        <Route path="/team/design"     element={<PageTransition><TeamDesign /></PageTransition>} />
        <Route path="/team/finances"   element={<PageTransition><TeamFinances /></PageTransition>} />
        <Route path="/team/marketing"  element={<PageTransition><TeamMarketing /></PageTransition>} />
        <Route path="/team/logistics"  element={<PageTransition><TeamLogistics /></PageTransition>} />

        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Cursor />
      <div className="hud-scan-line" />
      <div className="scanlines" />

      <ScrollToTop />
      <Navbar />
      <AppRoutes />
      <Footer />
    </BrowserRouter>
  )
}
