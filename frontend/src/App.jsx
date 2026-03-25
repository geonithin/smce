import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Academics from './pages/Academics'
import Research from './pages/Research'
import LifeAtSMCE from './pages/LifeAtSMCE'
import Admission from './pages/Admission'
import MandatoryDisclosure from './pages/MandatoryDisclosure'
import smceLogo from './assets/smce-logo.png'
import bgLogo from './assets/bg-logo.png'
function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      {/* Fixed Background Logo - Visible while scrolling */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `url(${bgLogo})`,
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '800px 800px',
          opacity: 0.2,
          zIndex: 1
        }}
      />
      
      <div className="relative min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/research" element={<Research />} />
            <Route path="/life-at-smce" element={<LifeAtSMCE />} />
            <Route path="/admission" element={<Admission />} />
            <Route path="/disclosure" element={<MandatoryDisclosure />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
