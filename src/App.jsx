import React from 'react'
import FloatingDecor from './components/FloatingDecor.jsx'
import Hero from './components/Hero.jsx'
import Letter from './components/Letter.jsx'
import RoseTap from './components/RoseTap.jsx'
import Reasons from './components/Reasons.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <FloatingDecor />
      <main className="relative z-10">
        <Hero />
        <Letter />
        <RoseTap />
        <Reasons />
        <Footer />
      </main>
    </div>
  )
}
