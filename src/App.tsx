import './App.css'
import './components/landing.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollReveal from './components/ScrollReveal'
import Hero from './components/sections/Hero'
import Nosotros from './components/sections/Nosotros'
import Productos from './components/sections/Productos'
import Coworking from './components/sections/Coworking'
import InfoUtil from './components/sections/InfoUtil'
import Contacto from './components/sections/Contacto'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AiOutlineWhatsApp } from 'react-icons/ai'

function App() {
  return (
    <div className="app-shell">
      <ScrollReveal />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/inicio" replace />} />
          <Route path="/inicio" element={<Hero />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/coworking" element={<Coworking />} />
          <Route path="/info" element={<InfoUtil />} />
          <Route path="/contacto" element={<Contacto />} />
          {/* fallback to inicio */}
          <Route path="*" element={<Navigate to="/inicio" replace />} />
        </Routes>
      </main>
      <a
        href="https://wa.me/5493417205016"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <AiOutlineWhatsApp size={28} />
      </a>
      <Footer />
    </div>
  )
}

export default App
