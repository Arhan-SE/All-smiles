"use client"
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useScrollAnimation from '../hooks/useScrollAnimation'

const testimonials = [
  {
    name: "John Smith",
    role: "Regular Patient",
    rating: 5,
    text: "Absolutely love the care I receive at All Smiles! The staff are professional, the facility is modern, and Dr. Johnson made my teeth whitening experience so comfortable. Highly recommend!",
    date: "15 June 2024",
    color: "#E8F5F2",
    iconColor: "#7FD8BE"
  },
  {
    name: "Michelle Harris",
    role: "New Patient",
    rating: 5,
    text: "Best dental clinic in town! I was nervous about my first appointment, but the team was so welcoming and compassionate. They explained everything clearly and made sure I was comfortable throughout.",
    date: "28 May 2024",
    color: "#FFE8F0",
    iconColor: "#FF6B9D"
  },
  {
    name: "David Wilson",
    role: "Implant Patient",
    rating: 5,
    text: "I had a dental implant procedure last month and the results are incredible. The professionalism and expertise of the doctors here are top-notch. I feel like I have my natural smile back!",
    date: "10 July 2024",
    color: "#E8F0FF",
    iconColor: "#6B9DFF"
  },
  {
    name: "Sarah Thompson",
    role: "Orthodontic Patient",
    rating: 5,
    text: "My daughter's braces treatment has been such a smooth journey. The orthodontist is patient and takes the time to explain every step. The clinic is always clean and the staff is wonderful.",
    date: "02 August 2024",
    color: "#F2E8FF",
    iconColor: "#9D6BFF"
  },
  {
    name: "Robert Brown",
    role: "Annual Checkup",
    rating: 5,
    text: "Consistency is what I love about All Smiles. I've been coming here for 5 years and the quality of care has never dipped. Truly the best dental experience you can ask for.",
    date: "20 September 2024",
    color: "#F5F5F5",
    iconColor: "#333333"
  }
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)
  
  useScrollAnimation('.testimonials-section')

  useEffect(() => {
    const timer = setInterval(() => {
      move(1)
    }, 6000)
    return () => clearInterval(timer)
  }, [current])

  const move = (step) => {
    setDirection(step)
    setCurrent((prev) => (prev + step + testimonials.length) % testimonials.length)
  }

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
      filter: "blur(10px)"
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)"
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
      filter: "blur(10px)"
    })
  }

  return (
    <section className="testimonials-section">
      <div className="container" style={{ position: 'relative', overflow: 'hidden', paddingBottom: '60px' }}>
        <div className="section-header" style={{ marginBottom: '60px' }}>
          <h2 className="section-title">What People Say About Us</h2>
          <p style={{ color: '#666', marginTop: '10px' }}>Join thousands of happy patients who trust our expertise.</p>
        </div>

        <div style={{ position: 'relative', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 200, damping: 25 },
                opacity: { duration: 0.4 },
                filter: { duration: 0.4 }
              }}
              style={{
                position: 'absolute',
                width: '100%',
                maxWidth: '650px'
              }}
            >
              <div className="testimonial-card" style={{ width: '100%', cursor: 'default' }}>
                <div className="testimonial-content">
                  <div className="testimonial-header">
                    <div className="testimonial-image-placeholder">
                      <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                        <circle cx="30" cy="30" r="30" fill={testimonials[current].color}/>
                        <circle cx="30" cy="24" r="10" fill={testimonials[current].iconColor}/>
                        <path d="M15 50C15 42 21 36 30 36C39 36 45 42 45 50" fill={testimonials[current].iconColor}/>
                      </svg>
                    </div>
                    <div className="testimonial-info">
                      <h4 className="testimonial-name">{testimonials[current].name}</h4>
                      <p style={{ fontSize: '0.9rem', color: '#888', marginBottom: '5px' }}>{testimonials[current].role}</p>
                      <div className="testimonial-rating" style={{ color: '#FFD700', fontSize: '1.2rem' }}>
                        {'★'.repeat(testimonials[current].rating)}
                      </div>
                    </div>
                  </div>
                  <p className="testimonial-text" style={{ fontSize: '1.2rem', lineHeight: '1.6', fontStyle: 'italic', marginBottom: '25px' }}>
                    &quot;{testimonials[current].text}&quot;
                  </p>
                  <span className="testimonial-date" style={{ fontWeight: '600' }}>{testimonials[current].date}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <button 
            onClick={() => move(-1)}
            style={{
              position: 'absolute',
              left: '0',
              zIndex: 10,
              background: '#fff',
              border: 'none',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            ←
          </button>
          <button 
            onClick={() => move(1)}
            style={{
              position: 'absolute',
              right: '0',
              zIndex: 10,
              background: '#fff',
              border: 'none',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            →
          </button>
        </div>

        <div className="slider-dots" style={{ position: 'absolute', bottom: '0', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '12px' }}>
          {testimonials.map((_, i) => (
            <span 
              key={i}
              className={`dot ${current === i ? 'active' : ''}`} 
              onClick={() => {
                setDirection(i > current ? 1 : -1)
                setCurrent(i)
              }}
              style={{
                width: current === i ? '30px' : '10px',
                height: '10px',
                borderRadius: '10px',
                background: current === i ? 'var(--primary-mint)' : '#ddd',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            ></span>
          ))}
        </div>
      </div>
    </section>
  )
}
