import { useState } from 'react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import LoginModal from '../../components/LoginPage/Login.jsx'
import Hero from '../../components/Hero/Hero.jsx'
import TrustedBy from '../../components/TrustedBy/TrustedBy.jsx'
import Stats from '../../components/Stats/Stats.jsx'
import Features from '../../components/Features/Features.jsx'
import HowItWorks from '../../components/HowItWorks/HowItWorks.jsx'
import ChatPreview from '../../components/ChatPreview/ChatPreview.jsx'
import WhyMedHelp from '../../components/WhyMedHelp/WhyMedHelp.jsx'
import Testimonials from '../../components/Testimonials/Testimonials.jsx'
import FAQ from '../../components/FAQ/FAQ.jsx'
import CTA from '../../components/CTA/CTA.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import './Landing.css'

function Landing() {
  const [lightTheme, setLightTheme] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)

  return (
    <div className={`site-shell${lightTheme ? ' theme-light' : ''}`}>
      <Navbar
        lightTheme={lightTheme}
        onThemeToggle={() => setLightTheme((value) => !value)}
        onLoginClick={() => setLoginOpen(true)}
      />
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
      <main>
        <Hero />
        <TrustedBy />
        <Stats />
        <Features />
        <HowItWorks />
        <ChatPreview />
        <WhyMedHelp />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default Landing