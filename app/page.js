"use client"
import { useState, useEffect } from 'react'
import IntroSection from '../components/IntroSection'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Services from '../components/Services'
import Doctors from '../components/Doctors'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'

// Global flag to track if intro has played during the JS lifecycle
let introHasPlayed = false;

export default function Home() {
  // Use a single state to control visibility and animation completion
  const [introStatus, setIntroStatus] = useState(introHasPlayed ? 'skipped' : 'playing')

  const handleIntroComplete = (finished) => {
    if (finished && introStatus === 'playing') {
      setIntroStatus('finished')
      introHasPlayed = true
    }
  }

  // Determine if we should render the IntroSection
  const showIntro = introStatus === 'playing' || introStatus === 'finished'
  // Determine if the intro is actually finished/skipped
  const isDone = introStatus === 'finished' || introStatus === 'skipped'

  useEffect(() => {
    if (isDone) {
      document.body.classList.add('intro-done')
    } else {
      document.body.classList.remove('intro-done')
    }
  }, [isDone])

  return (
    <>
      {introStatus === 'playing' && (
        <IntroSection onComplete={handleIntroComplete} />
      )}
      
      <main className={`main-content ${isDone ? 'visible' : ''} ${introStatus === 'skipped' ? 'instant' : ''}`}>
        <Hero />
        <Stats />
        <Services />
        <Doctors />
        <Testimonials />
        <Contact />
      </main>
    </>
  )
}
