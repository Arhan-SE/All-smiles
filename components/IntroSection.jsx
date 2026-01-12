"use client"
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollToPlugin)
}

export default function IntroSection({ onComplete }) {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const initialTextRef = useRef(null)
  const secondaryTextRef = useRef(null)
  const canvasContainerRef = useRef(null)
  
  const framesRef = useRef([])
  const frameCount = 230
  
  useEffect(() => {
    let isMounted = true

    // Split text for letter animation - check if already split to prevent double-wrapping
    const splitText = (element) => {
      if (!element || element.getAttribute('data-split')) return
      const text = element.textContent
      element.textContent = ""
      text.split("").forEach(char => {
        const span = document.createElement("span")
        span.textContent = char === " " ? "\u00A0" : char
        span.style.display = "inline-block"
        element.appendChild(span)
      })
      element.setAttribute('data-split', 'true')
    }

    splitText(initialTextRef.current)
    splitText(secondaryTextRef.current)

    const render = (index) => {
      const canvas = canvasRef.current
      if (!canvas || !framesRef.current[index]) return
      const context = canvas.getContext('2d')
      
      const img = framesRef.current[index]
      
      if (canvas.width !== img.width || canvas.height !== img.height) {
        canvas.width = img.width
        canvas.height = img.height
      }
      
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.drawImage(img, 0, 0, canvas.width, canvas.height)
    }

    // Preload frames
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image()
        const frameNumber = i.toString().padStart(3, '0')
        img.src = `/assets/intro-frames/ezgif-frame-${frameNumber}.jpg`
        img.onload = () => {
            if (!isMounted) return
            if (i === 1) render(0)
        }
        framesRef.current.push(img)
    }

    const ctx = gsap.context(() => {
      // 1. FULLY AUTOMATIC CINEMATIC TIMELINE
      document.body.style.overflow = 'hidden'

      const mainTl = gsap.timeline({
        paused: true, // Start paused to control initialization
        onComplete: () => {
          if (isMounted) {
            document.body.style.overflow = 'auto'
            onComplete(true) // Transition to Main Header
            gsap.set(sectionRef.current, { display: 'none' })
          }
        }
      })

      const initialChars = initialTextRef.current.querySelectorAll("span")
      const secondaryChars = secondaryTextRef.current.querySelectorAll("span")

      mainTl
        // PHASE 1: "Are you looking for a dentist?"
        .from(initialChars, {
          opacity: 0,
          y: 20,
          filter: "blur(10px)",
          stagger: 0.03,
          duration: 0.6,
          ease: "power3.out"
        })
        .to({}, { duration: 0.8 })
        .to(initialChars, {
          opacity: 0,
          y: -20,
          filter: "blur(10px)",
          stagger: 0.01,
          duration: 0.4,
          ease: "power3.in"
        })

        // PHASE 2: "We Got You!"
        .from(secondaryChars, {
          opacity: 0,
          y: 10,
          filter: "blur(5px)",
          stagger: 0.03,
          duration: 0.6,
          ease: "power2.out"
        }, "-=0.2")
        .to({}, { duration: 0.5 })

        // PHASE 3: 3D Animation
        .to(canvasContainerRef.current, {
          opacity: 1,
          duration: 0.6,
          ease: "power2.inOut"
        })
        .to({ frame: 0 }, {
          frame: frameCount - 1,
          duration: 2.5,
          ease: "none",
          onUpdate: function() {
            render(Math.floor(this.targets()[0].frame))
          }
        })

        .to(sectionRef.current, {
            opacity: 0,
            filter: "blur(20px)",
            duration: 0.8,
            ease: "power2.in"
        }, "-=0.3")

      // Kick off the timeline explicitly
      mainTl.play()

    }, sectionRef)

    return () => {
        isMounted = false
        // Ensure scroll is restored even if unmounted early
        document.body.style.overflow = 'auto'
        ctx.revert()
    }
  }, [onComplete])

  return (
    <section 
      ref={sectionRef} 
      className="intro-section" 
      style={{ 
        backgroundColor: '#000',
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        zIndex: 3000
      }}
    >
      <div ref={canvasContainerRef} className="intro-canvas-container" style={{ opacity: 0 }}>
        <canvas 
          ref={canvasRef} 
          className="intro-canvas"
          style={{ 
            width: '100vw', 
            height: '100vh', 
            objectFit: 'cover',
            display: 'block'
          }}
        />
      </div>
      
      <div className="intro-overlay" style={{ pointerEvents: 'none' }}>
        <h1 ref={initialTextRef} className="intro-main-text" style={{ color: '#fff', textAlign: 'center', position: 'absolute' }}>
          Are you looking for a dentist?
        </h1>
        
        <h1 
          ref={secondaryTextRef} 
          className="intro-secondary-text" 
          style={{ 
            position: 'absolute', 
            bottom: '10%', 
            right: '5%', 
            color: '#fff', 
            fontSize: 'clamp(1.5rem, 5vw, 3rem)',
            textAlign: 'right',
            fontWeight: 700
          }}
        >
          We Got You!
        </h1>
      </div>
    </section>
  )
}
